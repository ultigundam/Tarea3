import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from './Contexto';
import {
  EFWForm,useFormController, 
  type EFWFormFieldProps
} from '@envisiongroup/porygon/react-components/forms/EFWForm';
import './App.css';
import { EFWGroupButton } from '@envisiongroup/porygon/react-components/buttons/EFWGroupButton';
import { Drafts16Regular, EraserRegular, Table16Color, Table16Regular} from '@fluentui/react-icons';


const fields: EFWFormFieldProps[] = [
  { id: 'Titulo', title: 'Titulo', typeAsString: 'Text', internalName: 'titulo', required: true },
  { id: 'Descripcion', title: 'Descripcion', typeAsString: 'Note', internalName: 'descripcion' },
  { id: 'FechadePlazo', title: 'Fecha de Plazo', typeAsString: 'Date', internalName: 'fechadeplazo' },
  {
    id: 'Estado',
    title: 'Estado',
    typeAsString: 'Choice',
    internalName: 'estado',
    options: [
      { key: 'R', text: 'Realizado' },
      { key: 'P', text: 'Pendiente' },
      { key: 'NR', text: 'No Realizado' }
    ]
  },
  { id: 'Responsable', title: 'Responsable', typeAsString: 'Text', internalName: 'responsable' }
];

export default function App() {
  const { formRef, setValues, getValues, resetValues } = useFormController();
  const [currentForm, setCurrentForm] = useState({});
  const { addRow } = useFormContext();
  const navigate = useNavigate()
  const handleResetValues = () => {
    resetValues();
  };
  const handleguardarValues = () =>{
          addRow(currentForm as any);
          setCurrentForm({});
          resetValues();
  }
  const handlenavegar = () => {
      navigate('/tabla')
  }
  return (
    <div className="formm">
      <EFWForm
        formRef={formRef}
        title="Formulario Básico"
        description="Completa los campos requeridos."
        fields={fields}
        gridTemplateColumns={2}
        onValuesChange={values => setCurrentForm(values)}
      />
      <EFWGroupButton
       buttons={
            [
                          {      
              kind: 'EFWButton',
              props: {
                icon: <Drafts16Regular />,
                children: 'agregar',
                appearance: 'primary',
                onClick: handleguardarValues
              }
            },
                        {      
              kind: 'EFWButton',
              props: {
                icon: <Table16Regular/>,
                children: 'Ver Tabla',
                appearance: 'secondary',
                onClick: handlenavegar
              }
            },
              {      
              kind: 'EFWButton',
              props: {
                icon: <EraserRegular />,
                children: 'Borrar',
                appearance: 'secondary',
                onClick: handleResetValues
              }
            }
          ]
       }
      />
    </div>
  );
}
