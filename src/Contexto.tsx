import { createContext, useContext, useState } from 'react';

export type FormDatos = {
  titulo: string;
  descripcion?: string;
  fechadeplazo?: string;
  estado?: string;
  responsable?: string;
};

type FormContextType = {
  rows: FormDatos[];
  addRow: (row: FormDatos) => void;
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: React.ReactNode }) {
  const [rows, setRows] = useState<FormDatos[]>([]);

  const addRow = (row: FormDatos) => {
    setRows(prev => [...prev, { ...row }]);
  };

  return (
    <FormContext.Provider value={{ rows, addRow }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const ctx = useContext(FormContext);
  if (!ctx) {
    throw new Error('useFormContext debe usarse dentro de FormProvider');
  }
  return ctx;
}
