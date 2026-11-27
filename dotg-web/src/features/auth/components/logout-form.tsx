import { authCopy as uiCopy } from "../../../content/copy/auth.ts";
import { Button } from "@/components/ui/button";
import { logoutAction } from "../actions";

export function LogoutForm() {
  return (
    <form action={logoutAction}>
      <Button size="sm" type="submit" variant="secondary">
        {uiCopy.logoutForm.button}
      </Button>
    </form>
  );
}
