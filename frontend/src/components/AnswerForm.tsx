import { postAnswer } from "@/api/answer.api";
import { Controller, useForm } from "react-hook-form";
import AskQuestionEditor from "./AskQuestionEditor";
import Button from "@/common/Button";

interface Props {
  question_id: string;
  is_closed: boolean;
}

interface FormValues {
  content: string;
}

const AnswerForm = ({ question_id, is_closed }: Props) => {
  const { handleSubmit, reset, control, formState: { errors }, } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      await postAnswer({ question_id, content: data.content });
      reset();
    } catch (err) {
      console.error("Failed to add answer:", err);
    }
  };

  return !is_closed ? (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-semibold mb-2">Your Answer</h2>

        <div>
        <label className="block mb-1 font-semibold">description</label>
        <Controller
          name="content"
          control={control}
          rules={{ required: 'content is required' }}
          render={({ field }) => (
            <AskQuestionEditor value={field.value} onChange={field.onChange} />
          )}
        />
        {errors.content && <p className="text-red-500">{errors.content.message}</p>}
      </div>
<br />
      <Button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit Answer
      </Button>
    </form>
  ) : null;
};

export default AnswerForm;
