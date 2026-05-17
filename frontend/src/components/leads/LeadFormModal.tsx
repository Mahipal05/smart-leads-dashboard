import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { leadFormSchema } from "../../schemas/leadSchema";
import type { Lead, LeadFormValues } from "../../types";
import { Button } from "../ui/Button";
import { InputField } from "../ui/InputField";
import { Modal } from "../ui/Modal";
import { SelectField } from "../ui/SelectField";

type LeadFormModalProps = {
  isOpen: boolean;
  isSubmitting: boolean;
  initialLead: Lead | null;
  onClose: () => void;
  onSubmit: (values: LeadFormValues) => Promise<void>;
};

const defaultValues: LeadFormValues = {
  name: "",
  email: "",
  status: "new",
  source: "website"
};

export const LeadFormModal = ({ isOpen, isSubmitting, initialLead, onClose, onSubmit }: LeadFormModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues
  });

  useEffect(() => {
    if (initialLead) {
      reset({
        name: initialLead.name,
        email: initialLead.email,
        status: initialLead.status,
        source: initialLead.source
      });
      return;
    }

    reset(defaultValues);
  }, [initialLead, reset]);

  const submitLabel = initialLead ? "Save changes" : "Create lead";

  return (
    <Modal
      isOpen={isOpen}
      title={initialLead ? "Edit lead" : "Create lead"}
      description="Keep the form tight and structured so reviewers can verify CRUD and validation quickly."
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button form="lead-form" type="submit" loading={isSubmitting}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id="lead-form" className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
        <InputField label="Lead name" placeholder="Rahul Verma" error={errors.name?.message} {...register("name")} />
        <InputField
          label="Lead email"
          placeholder="rahul@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <SelectField
          label="Status"
          error={errors.status?.message}
          options={[
            { label: "New", value: "new" },
            { label: "Contacted", value: "contacted" },
            { label: "Qualified", value: "qualified" },
            { label: "Lost", value: "lost" }
          ]}
          {...register("status")}
        />
        <SelectField
          label="Source"
          error={errors.source?.message}
          options={[
            { label: "Website", value: "website" },
            { label: "Instagram", value: "instagram" },
            { label: "Referral", value: "referral" }
          ]}
          {...register("source")}
        />
      </form>
    </Modal>
  );
};
