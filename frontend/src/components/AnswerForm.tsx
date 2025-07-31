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
  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      await postAnswer({ question_id, content: data.content });
      reset();
    } catch (err) {
      console.error("Failed to add answer:", err);
    }
  };

  return !is_closed ? (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mt-8"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Answer</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <Controller
          name="content"
          control={control}
          rules={{ required: "Answer content is required" }}
          render={({ field }) => (
            <AskQuestionEditor value={field.value} onChange={field.onChange} />
          )}
        />
        {errors.content && (
          <p className="text-sm text-red-600 mt-1">{errors.content.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-lg transition duration-200"
        >
          Submit Answer
        </Button>
      </div>
    </form>
  ) : (
    <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 rounded-lg p-4 mt-8">
      <p className="flex items-center text-sm font-medium">
        🔒 This question has been closed. You can no longer submit answers.
      </p>
    </div>
  );
};

export default AnswerForm;
