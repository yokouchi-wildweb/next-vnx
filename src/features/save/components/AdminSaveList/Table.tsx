// src/features/save/components/AdminSaveList/Table.tsx

"use client";

import type { Save } from "@/features/save/entities";
import { useMemo } from "react";
import { BulkActionItems, DataTable, RecordSelectionTable, TableCellAction, selectBulkActions, type DataTableColumn } from "@/lib/tableSuite";
import { adminBulkActions } from "@/features/save/extensions/adminBulkActions";
import { useAdminBulkActionCan } from "@/features/core/user/hooks/useAdminBulkActionCan";
import { EditButton, DeleteButton } from "@/lib/crud/components";
import presenters from "@/features/save/presenters";
import { buildDomainColumns } from "@/lib/crud";
import { UI_BEHAVIOR_CONFIG } from "@/config/ui/ui-behavior-config";
import { domainDisplay as saveDisplay } from "@/features/save/entities/display";

export type AdminSaveListTableProps = {
  /**
   * Records to display. Optional so the component can render before data loads
   * without throwing errors.
   */
  saves?: Save[];
};

const [{ adminDataTable }] = UI_BEHAVIOR_CONFIG;
const adminDataTableFallback = adminDataTable?.emptyFieldFallback ?? "(未設定)";

const columns: DataTableColumn<Save>[] = buildDomainColumns<Save>({
  config: saveDisplay,
  presenters,
  actionColumn: {
    header: "操作",
    render: (d: Save) => (
      <TableCellAction>
        <EditButton domain={saveDisplay} id={d.id} />
        <DeleteButton domain={saveDisplay} id={d.id} />
      </TableCellAction>
    ),
  },
});

export default function AdminSaveListTable({ saves }: AdminSaveListTableProps) {
  // 一括操作: 受け口 adminBulkActions の項目(adminBulkActions/<名前>.tsx。D149)。項目が無ければ素の表
  const can = useAdminBulkActionCan();
  const bulkActionItems = useMemo(() => selectBulkActions(Object.values(adminBulkActions), { can }), [can]);

  if (bulkActionItems.length === 0) {
    return <DataTable
      items={saves ?? []}
      columns={columns}
      getKey={(d) => d.id}
      emptyValueFallback={adminDataTableFallback}
    />;
  }
  return <RecordSelectionTable
    items={saves ?? []}
    columns={columns}
    getKey={(d) => d.id}
    emptyValueFallback={adminDataTableFallback}
    // 行に操作のボタンがあるので、選択はチェックボックスだけ
    selectionBehavior="checkbox"
    bulkActions={(selection) => <BulkActionItems items={bulkActionItems} selection={selection} />}
  />;
}
