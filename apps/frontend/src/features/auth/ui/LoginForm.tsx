import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { EmailLoginForm } from "./EmailLoginForm";
import { TelegramLogin } from "./TelegramLogin";

export function LoginForm() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex justify-center">
        <CardTitle>Вход</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs defaultValue="telegram">
          <div className="flex justify-center">
            <TabsList variant="line">
              <TabsTrigger value="telegram">Telegram</TabsTrigger>
              <TabsTrigger value="email">Email</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="telegram">
            <TelegramLogin />
          </TabsContent>
          <TabsContent value="email">
            <EmailLoginForm />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
