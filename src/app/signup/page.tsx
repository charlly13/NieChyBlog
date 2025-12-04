
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { handleSignUp, type AuthFormState } from '@/lib/auth-actions';


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Creating Account..." : "Create an account"}
        </Button>
    )
}

export default function SignupPage() {
    const initialState: AuthFormState = {};
    const [state, formAction] = useActionState(handleSignUp, initialState);

  return (
    <div className="container flex min-h-[calc(100vh-10rem)] items-center justify-center py-12">
        <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
            <CardTitle className="text-xl">Sign Up</CardTitle>
            <CardDescription>
            Enter your information to create an admin account
            </CardDescription>
        </CardHeader>
        <CardContent>
            <form action={formAction} className="grid gap-4">
                 {state.message && (
                    <Alert variant={state.issues ? "destructive" : "default"}>
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>{state.issues ? "Error" : "Success"}</AlertTitle>
                        <AlertDescription>
                            {state.message}
                            {state.issues && (
                                <ul className="list-disc list-inside mt-2">
                                    {state.issues.map(issue => <li key={issue}>{issue}</li>)}
                                </ul>
                            )}
                        </AlertDescription>
                    </Alert>
                )}

                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="m@example.com"
                    required
                    />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required />
                </div>
                <SubmitButton />
            </form>
            <div className="mt-4 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline">
                Sign in
            </Link>
            </div>
        </CardContent>
        </Card>
    </div>
  );
}
