'use client';

import { useState } from 'react';
import { Text } from '@prisma/client';
import { createText, updateText } from '@/lib/actions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';

interface TextFormProps {
  categories: string[];
  text?: Text;
}

export function TextForm({ categories, text }: TextFormProps) {
  const [errors, setErrors] = useState<Record<string, string[]> | undefined>();

  const handleSubmit = async (formData: FormData) => {
    let res;
    if (text) {
      res = await updateText(text.id, formData);
    } else {
      res = await createText(formData);
    }
    if (res?.errors) {
      setErrors(res.errors);
    }
  };

  return (
    <form action={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="title">Sarlavha</Label>
        <Input id="title" name="title" defaultValue={text?.title} required />
        {errors?.title && <p className="mt-1 text-sm text-rose-600">{errors.title[0]}</p>}
      </div>
      <div>
        <Label htmlFor="content">Matn</Label>
        <Textarea
          id="content"
          name="content"
          rows={8}
          defaultValue={text?.content}
          required
        />
        {errors?.content && <p className="mt-1 text-sm text-rose-600">{errors.content[0]}</p>}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="category">Kategoriya</Label>
          <Select
            id="category"
            name="category"
            defaultValue={text?.category || categories[0]}
            options={categories.map((c) => ({ value: c, label: c }))}
          />
        </div>
        <div className="flex items-center gap-3 pt-6">
          <input
            id="active"
            name="active"
            type="checkbox"
            defaultChecked={text ? text.active : true}
            value="true"
            className="h-4 w-4 rounded border-gray-300"
          />
          <Label htmlFor="active">Faol</Label>
        </div>
      </div>
      {errors?.category && <p className="text-sm text-rose-600">{errors.category[0]}</p>}
      <Button type="submit">{text ? 'Yangilash' : "Yaratish"}</Button>
    </form>
  );
}
