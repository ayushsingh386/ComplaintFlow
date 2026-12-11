import ComplaintApp from '@/components/ComplaintApp'

export const dynamicParams = false
export function generateStaticParams(){
  return ['login','register','forgot-password','reset-password','dashboard','complaints','complaints/new','complaints/detail','notifications','profile','admin/dashboard','admin/complaints','admin/analytics','admin/users','admin/settings'].map((path)=>({slug:path.split('/')}))
}
export default function WorkspacePage(){return <ComplaintApp/>}
