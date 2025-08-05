import { useForm, Controller } from 'react-hook-form';
import { useState } from 'react';
import AskQuestionEditor from '@/components/AskQuestionEditor';
import type { AskQuestionFormValues } from '@/types';
import Input from '@/common/Input';
import Button from '@/common/Button';
import { addQuestion } from '@/api/question.api';
import { Sparkles } from 'lucide-react';
import { showSuccess, showWarning } from '@/utils/toast.util';

export default function AskQuestionForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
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
        setValue('tags', [...tags, newTag]);
      }
      setTagInput('');
    }
  };

  const removeTag = (index: number) => {
    const updated = [...tags];
    updated.splice(index, 1);
    setValue('tags', updated);
  };

  const onSubmit = async (data: AskQuestionFormValues) => {
    if (data.tags.length === 0) {
      showWarning("Please add at least one tag");
      return;
    }
    await addQuestion(data);
    showSuccess("Your question has been posted!")
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl mx-auto p-6 space-y-6 bg-gradient-to-br from-green-100 to-white shadow-xl rounded-2xl border border-green-200"
    >
      <h2 className="text-3xl font-bold text-green-700 flex items-center gap-2">
        <Sparkles className="text-green-500" />
        Ask a Question
      </h2>

      <Input
        label="Title"
        name="title"
        placeholder="Be specific and imagine you're asking a question to another developer"
        register={register}
        error={errors.title}
        required
        className="bg-white border-green-300 focus:border-green-500 focus:ring-green-500"
      />

      <div>
        <label className="block mb-1 font-semibold text-green-700">Description</label>
        <Controller
          name="description"
          control={control}
          rules={{ required: 'Description is required' }}
          render={({ field }) => (
            <AskQuestionEditor value={field.value} onChange={field.onChange} />
          )}
        />
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-semibold text-green-700">Tags</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map((tag, i) => (
            <div
              key={i}
              className="bg-green-100 text-green-800 px-3 py-1 rounded-full flex items-center gap-2 shadow-sm"
            >
              <span>#{tag}</span>
              <Button
                type="button"
                onClick={() => removeTag(i)}
                className="text-red-500 hover:text-red-700 font-bold text-sm"
              >
                ×
              </Button>
            </div>
          ))}
        </div>
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleTagKeyDown}
          placeholder="Press space to add tag"
          className="w-full border border-green-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      <Button
        type="submit"
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg text-lg font-semibold transition-colors shadow-md"
      >
        Post Your Question
      </Button>
    </form>
  );
}
