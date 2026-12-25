import {
  Input,
  Button,
  Form,
  Fieldset,
  FieldGroup,
  Label,
  TextField,
} from "@heroui/react";
import { useAppDispatch } from "@/store/hooks";
import { authService } from "@/services/auth.service";
import { useNavigate } from "@tanstack/react-router";
import { setUser } from "@/store/slices/authSlice";
import { useState } from "react";
import type { LoginRequest } from "@/types/Login";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [user, setData] = useState<LoginRequest>({
    username: "",
    password: "",
  });

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (user.username.length == 0 || user.password.length == 0) return;

    try {
      const { success, data } = await authService.login(user);

      if (success) {
        dispatch(setUser(data.user));
        await navigate({ to: "/home" });
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <>
      <div className="p-3 h-full">
        <div className="w-full flex items-center justify-center">
          <h2 className="font-semibold text-2xl self-center flex">Chinaloh</h2>
        </div>

        <Form onSubmit={handleSubmit}>
          <Fieldset className="mt-20">
            <FieldGroup>
              <TextField>
                <Label>Nombre de Usuario</Label>
                <Input
                  type="text"
                  placeholder="Juanito"
                  onChange={(e) =>
                    setData({ ...user, username: e.target.value })
                  }
                />
              </TextField>
              <TextField>
                <Label>Contraseña</Label>
                <Input
                  type="password"
                  placeholder="P4ssw0rd"
                  onChange={(e) =>
                    setData({ ...user, password: e.target.value })
                  }
                />
              </TextField>
            </FieldGroup>
            <Fieldset.Actions>
              <Button
                type="submit"
                className="w-full items-center justify-center bg-primary hover:bg-primary/80 text-white"
              >
                Iniciar Sesion
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </Form>
      </div>
    </>
  );
}
