import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { User, Briefcase, Wrench, Save, RefreshCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { usePortfolio } from "@/hooks/use-portfolio";

export default function Settings() {
  const { toast } = useToast();
  const { data, updateProfile, resetToDefaults } = usePortfolio();
  const [isLoading, setIsLoading] = useState(false);

  // Local state for profile form
  const [profileForm, setProfileForm] = useState(data.profile);

  // Update local state when data changes (e.g., on reset)
  useEffect(() => {
    setProfileForm(data.profile);
  }, [data.profile]);

  const handleSaveProfile = () => {
    setIsLoading(true);
    
    // Simulate loading delay for UX
    setTimeout(() => {
      updateProfile(profileForm);
      setIsLoading(false);
      toast({
        title: "Profile Updated",
        description: "Your portfolio profile has been updated successfully.",
      });
    }, 600);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all data to defaults? This cannot be undone.")) {
      resetToDefaults();
      toast({
        title: "Reset Complete",
        description: "Portfolio data reset to default values.",
      });
    }
  };

  return (
    <div className="container mx-auto px-6 py-16 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex justify-between items-end"
      >
        <div>
          <h1 className="text-4xl font-display font-bold mb-4">Settings</h1>
          <p className="text-muted-foreground text-lg">Manage your portfolio content and preferences.</p>
        </div>
        <Button variant="outline" onClick={handleReset} className="text-destructive border-destructive/20 hover:bg-destructive/10">
          <RefreshCcw className="mr-2 h-4 w-4" /> Reset All Data
        </Button>
      </motion.div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" /> Profile
          </TabsTrigger>
          <TabsTrigger value="experience" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" /> Experience
          </TabsTrigger>
          <TabsTrigger value="skills" className="flex items-center gap-2">
            <Wrench className="h-4 w-4" /> Skills
          </TabsTrigger>
        </TabsList>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Edit Profile Information</CardTitle>
                <CardDescription>
                  Update your personal details displayed on the home page.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="location">Location</Label>
                  <Input 
                    id="location" 
                    value={profileForm.location}
                    onChange={(e) => setProfileForm({...profileForm, location: e.target.value})}
                  />
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSaveProfile} disabled={isLoading}>
                    {isLoading ? "Saving..." : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experience">
            <Card>
              <CardHeader>
                <CardTitle>Manage Experience</CardTitle>
                <CardDescription>
                  Add, edit, or remove work experience entries.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 border-2 border-dashed border-border rounded-lg text-muted-foreground">
                  <p>Experience editor interface coming soon.</p>
                  <p className="text-sm mt-2">Currently managing: {data.experience.length} roles, {data.projects.length} projects</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills">
            <Card>
              <CardHeader>
                <CardTitle>Manage Skills</CardTitle>
                <CardDescription>
                  Update your technical and soft skills.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="text-center py-12 border-2 border-dashed border-border rounded-lg text-muted-foreground">
                  <p>Skills editor interface coming soon.</p>
                  <p className="text-sm mt-2">Currently managing: {data.skills.length} skill categories</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </motion.div>
      </Tabs>
    </div>
  );
}