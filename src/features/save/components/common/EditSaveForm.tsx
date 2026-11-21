// src/features/save/components/common/EditSaveForm.tsx

"use client";

import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SaveUpdateSchema } from "@/features/save/entities/schema";
import type { SaveUpdateFields } from "@/features/save/entities/form";
import type { Save } from "@/features/save/entities";
import { useUpdateSave } from "@/features/save/hooks/useUpdateSave";
import { SaveForm } from "./SaveForm";
import { useRouter } from "@/lib/unsavedGuard";
import { useToast, useLoadingToast } from "@/lib/toast";
import { err } from "@/lib/errors";
import { buildFormDefaultValues } from "@/components/Form/FieldRenderer";
import { domainDisplay } from "@/features/save/entities/display";

type Props = {
  save: Save;
  redirectPath?: string;
};

export default function EditSaveForm({ save, redirectPath = "/" }: Props) {
  const methods = useForm<SaveUpdateFields>({
    resolver: zodResolver(SaveUpdateSchema) as Resolver<SaveUpdateFields>,
    mode: "onSubmit",
    shouldUnregister: false,
    defaultValues: buildFormDefaultValues(domainDisplay, save) as SaveUpdateFields,
  });

  const router = useRouter();
  const { showToast } = useToast();
  const { trigger, isMutating } = useUpdateSave();

  useLoadingToast(isMutating, "更新中です…");

  const submit = async (data: SaveUpdateFields) => {
    try {
      await trigger({ id: save.id, data });
      showToast("更新しました", "success");
      router.push(redirectPath);
    } catch (error) {
      showToast(err(error, "更新に失敗しました"), "error");
    }
  };

  return (
    <SaveForm
      methods={methods}
      onSubmitAction={submit}
      isMutating={isMutating}
      submitLabel="更新"
      onCancel={() => router.push(redirectPath)}
    />
  );
}
