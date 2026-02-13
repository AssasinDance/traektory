import type { TableProps } from 'antd'

export interface DataItem {
    id: number;
    name: string;
    model: string;
    year: number;
    color: string;
    price: number;
    latitude: number;
    longitude: number;
}
export type UserData = DataItem[]
export interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  dataIndex: keyof DataItem;
  record: DataItem;
  handleSave: (record: DataItem) => void;
}
export interface EditableRowProps {
  index: number;
}
export type ColumnTypes = Exclude<TableProps<UserData>['columns'], undefined>;