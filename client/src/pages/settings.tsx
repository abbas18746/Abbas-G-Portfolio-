import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { User, Briefcase, Wrench, Save, RefreshCcw, Plus, Trash2, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { usePortfolio, ExperienceItem, ProjectItem, EducationItem, SkillCategory } from "@/hooks/use-portfolio";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";

export default function Settings() {
  const { toast } = useToast();
  const { 
    data, 
    updateProfile, 
    updateExperience, 
    updateProjects,
    updateEducation,
    updateSkills,
    resetToDefaults 
  } = usePortfolio();
  
  const [isLoading, setIsLoading] = useState(false);

  // Local state for profile form
  const [profileForm, setProfileForm] = useState(data.profile);

  // Update local state when data changes (e.g., on reset)
  useEffect(() => {
    setProfileForm(data.profile);
  }, [data.profile]);

  const handleSaveProfile = () => {
    setIsLoading(true);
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
                  <Label htmlFor="tagline">Tagline</Label>
                  <Textarea
                    id="tagline"
                    value={profileForm.tagline}
                    onChange={(e) => setProfileForm({...profileForm, tagline: e.target.value})}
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
            <div className="space-y-6">
              {/* Work Experience Section */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Work Experience</CardTitle>
                    <CardDescription>Manage your professional history.</CardDescription>
                  </div>
                  <AddExperienceDialog onAdd={(newItem) => updateExperience([...data.experience, newItem])} />
                </CardHeader>
                <CardContent className="space-y-4">
                  {data.experience.map((exp, index) => (
                    <div key={exp.id} className="flex items-start justify-between p-4 border rounded-lg bg-secondary/10">
                      <div>
                        <h4 className="font-medium">{exp.role}</h4>
                        <p className="text-sm text-muted-foreground">{exp.company} • {exp.period}</p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{exp.description[0]}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive hover:text-destructive"
                        onClick={() => {
                          const newExp = [...data.experience];
                          newExp.splice(index, 1);
                          updateExperience(newExp);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  {data.experience.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">No experience entries yet.</p>
                  )}
                </CardContent>
              </Card>

              {/* Projects Section */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Projects</CardTitle>
                    <CardDescription>Showcase your key projects.</CardDescription>
                  </div>
                  <AddProjectDialog onAdd={(newItem) => updateProjects([...data.projects, newItem])} />
                </CardHeader>
                <CardContent className="space-y-4">
                  {data.projects.map((proj, index) => (
                    <div key={proj.id} className="flex items-start justify-between p-4 border rounded-lg bg-secondary/10">
                      <div>
                        <h4 className="font-medium">{proj.title}</h4>
                        <p className="text-sm text-muted-foreground">{proj.tech}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive hover:text-destructive"
                        onClick={() => {
                          const newProjs = [...data.projects];
                          newProjs.splice(index, 1);
                          updateProjects(newProjs);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  {data.projects.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">No projects yet.</p>
                  )}
                </CardContent>
              </Card>

              {/* Education Section */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Education</CardTitle>
                    <CardDescription>Your academic background.</CardDescription>
                  </div>
                  <AddEducationDialog onAdd={(newItem) => updateEducation([...data.education, newItem])} />
                </CardHeader>
                <CardContent className="space-y-4">
                  {data.education.map((edu, index) => (
                    <div key={index} className="flex items-start justify-between p-4 border rounded-lg bg-secondary/10">
                      <div>
                        <h4 className="font-medium">{edu.title}</h4>
                        <p className="text-sm text-muted-foreground">{edu.school} • {edu.period}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive hover:text-destructive"
                        onClick={() => {
                          const newEdu = [...data.education];
                          newEdu.splice(index, 1);
                          updateEducation(newEdu);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="skills">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Manage Skills</CardTitle>
                  <CardDescription>Update your technical and soft skills.</CardDescription>
                </div>
                <AddSkillCategoryDialog onAdd={(newItem) => updateSkills([...data.skills, newItem])} />
              </CardHeader>
              <CardContent className="space-y-6">
                {data.skills.map((category, catIndex) => (
                  <div key={catIndex} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-lg">{category.title}</h3>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-destructive hover:text-destructive h-8"
                        onClick={() => {
                          const newSkills = [...data.skills];
                          newSkills.splice(catIndex, 1);
                          updateSkills(newSkills);
                        }}
                      >
                        Remove Category
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {category.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-secondary text-secondary-foreground">
                          {skill}
                          <button 
                            className="ml-2 hover:text-destructive"
                            onClick={() => {
                              const newSkills = [...data.skills];
                              newSkills[catIndex].skills.splice(skillIndex, 1);
                              updateSkills(newSkills);
                            }}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Add new skill..." 
                        className="max-w-[200px] h-8 text-sm"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            const target = e.target as HTMLInputElement;
                            if (target.value.trim()) {
                              const newSkills = [...data.skills];
                              newSkills[catIndex].skills.push(target.value.trim());
                              updateSkills(newSkills);
                              target.value = '';
                            }
                          }
                        }}
                      />
                      <Button variant="outline" size="sm" className="h-8" onClick={(e) => {
                        const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                        if (input.value.trim()) {
                          const newSkills = [...data.skills];
                          newSkills[catIndex].skills.push(input.value.trim());
                          updateSkills(newSkills);
                          input.value = '';
                        }
                      }}>Add</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </motion.div>
      </Tabs>
    </div>
  );
}

// Helper Dialog Components

function AddExperienceDialog({ onAdd }: { onAdd: (item: ExperienceItem) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ role: "", company: "", period: "", desc: "" });

  const handleSubmit = () => {
    onAdd({
      id: Date.now().toString(),
      role: form.role,
      company: form.company,
      period: form.period,
      description: form.desc.split('\n').filter(Boolean)
    });
    setOpen(false);
    setForm({ role: "", company: "", period: "", desc: "" });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" /> Add Experience</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Work Experience</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label>Role / Position</Label>
            <Input value={form.role} onChange={e => setForm({...form, role: e.target.value})} />
          </div>
          <div className="grid gap-2">
            <Label>Company</Label>
            <Input value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
          </div>
          <div className="grid gap-2">
            <Label>Period</Label>
            <Input value={form.period} onChange={e => setForm({...form, period: e.target.value})} placeholder="e.g. Feb 2024 - Present" />
          </div>
          <div className="grid gap-2">
            <Label>Description (One point per line)</Label>
            <Textarea value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Add Experience</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AddProjectDialog({ onAdd }: { onAdd: (item: ProjectItem) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", tech: "", desc: "", link: "" });

  const handleSubmit = () => {
    onAdd({
      id: Date.now().toString(),
      title: form.title,
      tech: form.tech,
      description: form.desc.split('\n').filter(Boolean),
      link: form.link
    });
    setOpen(false);
    setForm({ title: "", tech: "", desc: "", link: "" });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" /> Add Project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Project</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label>Project Title</Label>
            <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          </div>
          <div className="grid gap-2">
            <Label>Tech Stack</Label>
            <Input value={form.tech} onChange={e => setForm({...form, tech: e.target.value})} placeholder="e.g. React, Node.js" />
          </div>
          <div className="grid gap-2">
            <Label>Project Link (Optional)</Label>
            <Input value={form.link} onChange={e => setForm({...form, link: e.target.value})} placeholder="https://..." />
          </div>
          <div className="grid gap-2">
            <Label>Description (One point per line)</Label>
            <Textarea value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Add Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AddEducationDialog({ onAdd }: { onAdd: (item: EducationItem) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", school: "", period: "" });

  const handleSubmit = () => {
    onAdd({
      title: form.title,
      school: form.school,
      period: form.period
    });
    setOpen(false);
    setForm({ title: "", school: "", period: "" });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" /> Add Education</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Education</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label>Degree / Certificate</Label>
            <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          </div>
          <div className="grid gap-2">
            <Label>School / Institution</Label>
            <Input value={form.school} onChange={e => setForm({...form, school: e.target.value})} />
          </div>
          <div className="grid gap-2">
            <Label>Period</Label>
            <Input value={form.period} onChange={e => setForm({...form, period: e.target.value})} />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Add Education</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AddSkillCategoryDialog({ onAdd }: { onAdd: (item: SkillCategory) => void }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");

  const handleSubmit = () => {
    onAdd({
      title: title,
      skills: []
    });
    setOpen(false);
    setTitle("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm"><Plus className="h-4 w-4 mr-2" /> Add Category</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Skill Category</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label>Category Name</Label>
            <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Backend Development" />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Add Category</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}