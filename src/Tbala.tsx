import { EFWTable } from '@envisiongroup/porygon/react-components/tables/EFWTable';
import { type EFWFormFieldProps } from '@envisiongroup/porygon/react-components/forms/EFWForm';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormContext } from './Contexto';
import { EFWGroupButton } from '@envisiongroup/porygon/react-components/buttons/EFWGroupButton';
import { ArrowLeft12Regular, Form20Regular } from '@fluentui/react-icons';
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


export default function MiTabla(){
  const { rows } = useFormContext();
  const navigate = useNavigate()
  const handlenavegar = () => {
      navigate('/')
  }
  return (
    <div>
    <EFWTable
    fields={fields}
    items={rows}
    height={400}
    autoSizeColumns={true}
  />
    <div>
    <EFWGroupButton
    buttons={
            [
                          {      
              kind: 'EFWButton',
              props: {
                icon: <ArrowLeft12Regular/>,
                children: 'Volver al form',
                appearance: 'primary',
                onClick: handlenavegar
              }
            }]}
    />
    </div>
  </div>
);
}