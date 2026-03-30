'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Loader2, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { useCreatePortfolio } from '@/hooks/use-portfolios';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  headline: z.string().min(1, 'Headline is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  location: z.string().optional(),
  summary: z.string().min(1, 'Summary is required'),
  linkedin: z
    .string()
    .url('Enter a valid URL')
    .optional()
    .or(z.literal('')),
  github: z
    .string()
    .url('Enter a valid URL')
    .optional()
    .or(z.literal('')),
  website: z
    .string()
    .url('Enter a valid URL')
    .optional()
    .or(z.literal('')),
});

type FormValues = z.infer<typeof formSchema>;

const step1Fields: (keyof FormValues)[] = [
  'firstName',
  'lastName',
  'headline',
  'email',
  'summary',
];

export function ManualCreationFlow() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [skillsError, setSkillsError] = useState<string | null>(null);

  const createPortfolio = useCreatePortfolio();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      linkedin: '',
      github: '',
      website: '',
    },
  });

  function addSkill(raw: string) {
    const trimmed = raw.replace(/,+$/, '').trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
      setSkillsError(null);
    }
    setSkillInput('');
  }

  function handleSkillKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill(skillInput);
    }
  }

  function removeSkill(skill: string) {
    setSkills((prev) => prev.filter((s) => s !== skill));
  }

  async function handleNext() {
    const valid = await form.trigger(step1Fields);
    if (valid) setStep(2);
  }

  async function onSubmit(values: FormValues) {
    if (skills.length === 0) {
      setSkillsError('Add at least one skill');
      return;
    }

    const payload = {
      title: `${values.firstName} ${values.lastName}'s Portfolio`,
      content: {
        firstName: values.firstName,
        lastName: values.lastName,
        headline: values.headline,
        summary: values.summary,
        email: values.email,
        phone: values.phone,
        location: values.location,
        socialLinks: {
          linkedin: values.linkedin || undefined,
          github: values.github || undefined,
          website: values.website || undefined,
        },
        skills,
        workExperience: [],
        education: [],
        projects: [],
        certifications: [],
        languages: [],
        achievements: [],
      },
    };

    createPortfolio.mutate(payload, {
      onSuccess: (data) => {
        router.push(`/dashboard/portfolio/${data.id}`);
      },
    });
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Step progress */}
      <div className="flex items-center gap-2">
        <div
          className={cn(
            'h-1.5 flex-1 rounded-full transition-colors duration-300',
            step >= 1 ? 'bg-slate-900' : 'bg-slate-200',
          )}
        />
        <div
          className={cn(
            'h-1.5 flex-1 rounded-full transition-colors duration-300',
            step >= 2 ? 'bg-slate-900' : 'bg-slate-200',
          )}
        />
        <span className="text-xs font-medium text-slate-500 whitespace-nowrap ml-1">
          Step {step} of 2
        </span>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* ── Step 1 ── */}
          {step === 1 && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="headline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Professional Headline</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Full Stack Engineer at Acme Corp"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Phone{' '}
                        <span className="text-slate-400 font-normal">
                          (optional)
                        </span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="+1 555 000 0000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Location{' '}
                      <span className="text-slate-400 font-normal">
                        (optional)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="New York, USA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="summary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Professional Summary</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={4}
                        placeholder="Brief overview of your experience and goals..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}

          {/* ── Step 2 ── */}
          {step === 2 && (
            <>
              {/* Skills tag input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Skills
                </label>
                <div
                  className={cn(
                    'flex flex-wrap gap-2 min-h-[44px] px-3 py-2 rounded-md border bg-white',
                    skillsError ? 'border-red-400' : 'border-slate-200',
                  )}
                >
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 text-sm rounded-md px-2 py-0.5"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="text-slate-400 hover:text-slate-700"
                        aria-label={`Remove ${skill}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleSkillKeyDown}
                    onBlur={() => {
                      if (skillInput.trim()) addSkill(skillInput);
                    }}
                    placeholder={
                      skills.length === 0
                        ? 'Type a skill and press Enter'
                        : 'Add more...'
                    }
                    className="flex-1 min-w-[120px] outline-none text-sm bg-transparent placeholder:text-slate-400"
                  />
                </div>
                {skillsError && (
                  <p className="text-sm text-red-500">{skillsError}</p>
                )}
                <p className="text-xs text-slate-400">
                  Press Enter or comma to add each skill
                </p>
              </div>

              <FormField
                control={form.control}
                name="linkedin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      LinkedIn{' '}
                      <span className="text-slate-400 font-normal">
                        (optional)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://linkedin.com/in/yourname"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="github"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      GitHub{' '}
                      <span className="text-slate-400 font-normal">
                        (optional)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://github.com/yourname"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Website{' '}
                      <span className="text-slate-400 font-normal">
                        (optional)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://yourwebsite.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          )}

          {/* Navigation buttons */}
          <div className="flex gap-3 pt-2">
            {step === 2 && (
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setStep(1)}
                disabled={createPortfolio.isPending}
              >
                Back
              </Button>
            )}
            {step === 1 ? (
              <Button
                type="button"
                className="flex-1 bg-slate-900 hover:bg-slate-800"
                onClick={handleNext}
              >
                Next
              </Button>
            ) : (
              <Button
                type="submit"
                className="flex-1 bg-slate-900 hover:bg-slate-800"
                disabled={createPortfolio.isPending}
              >
                {createPortfolio.isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {createPortfolio.isPending
                  ? 'Creating...'
                  : 'Create Portfolio'}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
