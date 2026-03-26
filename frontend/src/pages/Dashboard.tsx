
import { useState } from 'react'
import '../App.css'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateContentModel } from '../components/CreateContentModel'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Sidebar } from '../components/Sidebar'
import { useContent } from '../hooks/useContent'

function DashBoard() {
  const [modalOpen, setModalOpen] = useState(false);
  const { contents, refetch } = useContent();


  return (
    <div>
      <Sidebar />
      <div className='p-4 ml-75 min-h-screen bg-gray-100 border-2'>
      <CreateContentModel open={modalOpen} onClose = {()=>{
        setModalOpen(false);
      }} onCreated={refetch} />
      <div className="flex justify-end gap-4">
        <Button onClick={() => {
          setModalOpen(true)
        }} variant='primary' text = 'Add Content' startIcon={<PlusIcon />} />
        <Button variant='secondary' text = 'Share Brain' startIcon={<ShareIcon />} />
      </div>
      
      <div className="flex gap-4">
        {
          contents.map(({type, link, title}) => <Card type = {type} link={link} title={title} /> )
        }
      </div>
      
      </div>
    </div>
    
  )
}

export default DashBoard