import { useForm, Controller } from 'react-hook-form';
import { useState } from 'react';
import AskQuestionEditor from '@/components/AskQuestionEditor';
import type { AskQuestionFormValues } from '@/types';
import Input from '@/common/Input';
import Button from '@/common/Button';
import { addQuestion } from '@/api/question.api';


export default function AskQuestionForm() {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AskQuestionFormValues>({
    defaultValues: {
      title: '',
      description: '',
      tags: [],
    },
  });

  const [tagInput, setTagInput] = useState('');

  const tags = watch('tags') ?? [];

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      const newTag = tagInput.trim().replace(/\s+/g, '-');
      if (newTag.length >= 2 && !tags.includes(newTag)) {
        const updated = [...tags, newTag];
        setValue('tags', updated);
      }
      setTagInput('');
    }
  };

  const removeTag = (index: number) => {
    const updated = [...tags];
    updated.splice(index, 1);
    setValue('tags', updated);
  };

  const onSubmit = async(data: AskQuestionFormValues) => {
    if (data.tags.length === 0) {
      alert('Please add at least one tag');
      return;
    }
    await addQuestion(data);
    console.log('Submitted:', data);

  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-3xl mx-auto p-4">

      <Input
        label="Title"
        name="title"
        placeholder="Enter a clear title"
        register={register}
        error={errors.title}
        required
      />

      <div>
        <label className="block mb-1 font-semibold">description</label>
        <Controller
          name="description"
          control={control}
          rules={{ required: 'description is required' }}
          render={({ field }) => (
            <AskQuestionEditor value={field.value} onChange={field.onChange} />
          )}
        />
        {errors.description && <p className="text-red-500">{errors.description.message}</p>}
      </div>

   
      <div>
        <label className="block mb-1 font-semibold">Tags</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map((tag, i) => (
            <div key={i} className="bg-gray-200 px-2 py-1 rounded flex items-center gap-1">
              <span>{tag}</span>
              <Button
                type="button"
                onClick={() => removeTag(i)}
                className="text-red-500 hover:text-red-700 font-bold"
              >
                &times;
              </ Button>
            </div>
          ))}
        </div>
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleTagKeyDown}
          placeholder="Type tag and press space"
          className="border px-3 py-2 rounded w-full"
        />
      </div>

      <Button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit Question
      </Button>
    </form>
  );
}
