import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiCheckCircle, FiSave } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateProfile } from "@/store/authSlice";

const DashboardSettings = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [role, setRole] = useState(user?.role || "Admin");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProfile({ name, email, role }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Account Settings</CardTitle>
        <p className="text-xs text-muted-foreground">
          Update your profile details stored in Redux auth state.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="settings-name">Full Name</Label>
            <Input
              id="settings-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="settings-email">Email Address</Label>
            <Input
              id="settings-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="settings-role">Role</Label>
            <Input
              id="settings-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>

          {saved && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 text-emerald-700 px-3 py-2 text-sm">
              <FiCheckCircle className="h-4 w-4" />
              Profile updated in Redux!
            </div>
          )}

          <Button type="submit">
            <FiSave className="h-4 w-4" /> Save Changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default DashboardSettings;
