import { Field, FieldDescription } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

type TextareaFieldProps = {
  resolutionNote: string;
  onChange: (value: string) => void;
};

export function TextareaField({
  resolutionNote,
  onChange,
}: TextareaFieldProps) {
  return (
    <Field>
      <FieldDescription>Enter your resolution note below.</FieldDescription>
      <Textarea
        id="textarea-message"
        placeholder="Type your note here."
        onChange={(event) => onChange(event.target.value)}
        value={resolutionNote}
        maxLength={500}
        aria-label="Resolution note"
        autoFocus
      />
      <FieldDescription className="text-right">
        {resolutionNote.length}/500 characters
      </FieldDescription>
    </Field>
  );
}
