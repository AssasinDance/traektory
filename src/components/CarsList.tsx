import { Table, Form, Input } from 'antd'
import type { GetRef, InputRef } from 'antd'
import type { DataItem, EditableCellProps, EditableRowProps, UserData, ColumnTypes } from '../types'
import React, { useRef, useEffect, useState, useContext } from 'react'

type FormInstance<T> = GetRef<typeof Form<T>>;

const EditableContext = React.createContext<FormInstance<any> | null>(null);

const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  );
};

const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<InputRef>(null);
  const form = useContext(EditableContext)!;

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({ [dataIndex]: record[dataIndex] });
  };

  const save = async () => {
    try {
      const values = await form.validateFields();

      toggleEdit();
      handleSave({ ...record, ...values });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[{ required: true, message: `${title} is required.` }]}
      >
        <Input ref={inputRef} onPressEnter={save} onBlur={save} />
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingInlineEnd: 24 }}
        onClick={toggleEdit}
      >
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

export default function CarsList({ data, setData }) {
    const defaultColumns: (ColumnTypes[number] & { editable?: boolean; dataIndex: string })[] = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            editable: true,
        },
        {
            title: 'Model',
            dataIndex: 'model',
            key: 'model',
        },
        {
            title: 'Year',
            dataIndex: 'year',
            key: 'year',
            sorter: (a: DataItem, b: DataItem) => a.year - b.year,
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            sorter: (a: DataItem, b: DataItem) => a.price - b.price,
            editable: true,
        },
        {
            title: 'Delete?',
            key: 'delete',
            render: (_, record: DataItem) => (<button color='red' onClick={() => {
                const dataAfterDeleting = data.filter((item: DataItem) => item.id !== record.id)

                setData(dataAfterDeleting)
            }}>Delete</button>)
        },
    ]

    const handleSave = (row: DataItem) => {
        const newData = [...data];
        const index = newData.findIndex((item) => row.id === item.id);
        const item = newData[index];
        newData.splice(index, 1, {
        ...item,
        ...row,
        });
        setData(newData);
    };

    const components = {
        body: {
        row: EditableRow,
        cell: EditableCell,
        },
    };

    const columns = defaultColumns.map((col) => {
        if (!col.editable) {
        return col;
        }
        return {
        ...col,
        onCell: (record: UserData) => ({
            record,
            editable: col.editable,
            dataIndex: col.dataIndex,
            title: col.title,
            handleSave,
        }),
        };
    });

    return <Table columns={columns} dataSource={data} components={components} rowKey={(record) => record.id}></Table>
    // return data.map((item) => (<li key={item.id}>{`${item.name}, ${item.model}, ${item.year}, ${item.price}`}</li>))
}