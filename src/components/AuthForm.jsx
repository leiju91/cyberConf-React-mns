import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AuthForm({
  title,
  fields,
  error,
  loading,
  onSubmit,
  submitLabel,
  loadingLabel,
  footer,
}) {
  return (
    <div className="flex justify-center pt-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            {error && (
              <p
                role="alert"
                className="rounded bg-destructive/10 p-3 text-sm text-destructive"
              >
                {error}
              </p>
            )}

            {fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label htmlFor={field.id}>{field.label}</Label>
                <Input
                  id={field.id}
                  type={field.type ?? "text"}
                  placeholder={field.placeholder}
                  value={field.value}
                  onChange={field.onChange}
                  autoComplete={field.autoComplete}
                  required
                />
              </div>
            ))}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? loadingLabel : submitLabel}
            </Button>

            {footer}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
