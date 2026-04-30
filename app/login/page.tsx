"use client";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContex";
import { doctors, nurses, Role } from "@/data/mockData";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const page = ({
  searchParams,
}: {
  searchParams: Promise<{ role: string }>;
}) => {
  const { role: rawRole } = use(searchParams);
  const role = rawRole as Role;
  const router = useRouter();
  const { login } = useAuth();

  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const random = () => {
    const num: number = Math.floor(Math.random() * 3);
    if (role === 'doctor') {
      setUserName(doctors[num].name);
      setPassword(doctors[num].password);
    }else{
      setUserName(nurses[num].name);
      setPassword(nurses[num].password);
    }
  };
  const handleLogin = () => {
    const user =
      role === "doctor"
        ? doctors.find((d) => d.name === userName && d.password === password)
        : nurses.find((n) => n.name === userName && n.password === password);
    if (!user) {
      setError("user not found");
      return;
    }
    login(role, user);
    router.push(`/${role}`);
  };

  return (
    <div>
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Card className="w-[400px]">
          <CardHeader>
            <div className="flex">
              <div>
                <CardTitle>Login as {role}</CardTitle>
                <CardDescription>Enter your credentials</CardDescription>
              </div>
              <Button className="w-20 ml-40 " onClick={() => random()}>
                Auto Fill
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
            />
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button onClick={() => handleLogin()}>Login Button</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default page;
