import type { OnStart } from "@flamework/core";
import { Service } from "@flamework/core";

@Service()
export class HealthService implements OnStart {
  public onStart(): void {
    print("[Server] Flamework services started.");
  }
}
