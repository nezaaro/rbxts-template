import type { OnStart } from "@flamework/core";
import { Controller } from "@flamework/core";

@Controller()
export class HealthController implements OnStart {
  public onStart(): void {
    print("[Client] Flamework controllers started.");
  }
}
