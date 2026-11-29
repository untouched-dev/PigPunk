/**
 * Transport boundary only. It intentionally moves opaque binary frames.
 * Do not implement packet fields here until the actual Rust serializer has
 * been inspected and represented by a versioned PacketCodec.
 */
export type TransportState = "idle" | "connecting" | "connected" | "reconnecting" | "disconnected";

export interface GameTransport {
  readonly state: TransportState;
  connect(url: string, protocols?: string | string[]): Promise<void>;
  send(frame: ArrayBuffer): void;
  close(code?: number, reason?: string): void;
  onFrame(listener: (frame: ArrayBuffer) => void): () => void;
  onState(listener: (state: TransportState) => void): () => void;
}

export class BrowserWebSocketTransport implements GameTransport {
  private socket: WebSocket | null = null;
  private currentState: TransportState = "idle";
  private frameListeners = new Set<(frame: ArrayBuffer) => void>();
  private stateListeners = new Set<(state: TransportState) => void>();

  get state() {
    return this.currentState;
  }

  connect(url: string, protocols?: string | string[]) {
    if (typeof window === "undefined") return Promise.reject(new Error("WebSocket is only available in the browser"));
    if (this.socket && this.socket.readyState <= WebSocket.OPEN) {
      return Promise.reject(new Error("A WebSocket connection already exists"));
    }
    this.setState("connecting");
    return new Promise<void>((resolve, reject) => {
      const socket = new WebSocket(url, protocols);
      socket.binaryType = "arraybuffer";
      this.socket = socket;
      socket.addEventListener("open", () => {
        this.setState("connected");
        resolve();
      }, { once: true });
      socket.addEventListener("message", (event: MessageEvent<ArrayBuffer | Blob | string>) => {
        if (event.data instanceof ArrayBuffer) {
          for (const listener of this.frameListeners) listener(event.data);
        } else if (event.data instanceof Blob) {
          void event.data.arrayBuffer().then((frame) => {
            for (const listener of this.frameListeners) listener(frame);
          });
        } else {
          console.warn("Ignored text WebSocket frame; PigPunk protocol expects binary frames");
        }
      });
      socket.addEventListener("close", () => this.setState("disconnected"));
      socket.addEventListener("error", () => {
        this.setState("disconnected");
        reject(new Error("WebSocket connection failed"));
      }, { once: true });
    });
  }

  send(frame: ArrayBuffer) {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
      throw new Error("Cannot send: WebSocket is not connected");
    }
    this.socket.send(frame);
  }

  close(code?: number, reason?: string) {
    this.socket?.close(code, reason);
    this.socket = null;
    this.setState("disconnected");
  }

  onFrame(listener: (frame: ArrayBuffer) => void) {
    this.frameListeners.add(listener);
    return () => this.frameListeners.delete(listener);
  }

  onState(listener: (state: TransportState) => void) {
    this.stateListeners.add(listener);
    listener(this.currentState);
    return () => this.stateListeners.delete(listener);
  }

  private setState(state: TransportState) {
    this.currentState = state;
    for (const listener of this.stateListeners) listener(state);
  }
}
