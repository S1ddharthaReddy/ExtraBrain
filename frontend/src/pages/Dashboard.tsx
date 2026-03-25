
import { useState } from 'react'
import '../App.css'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateContentModel } from '../components/CreateContentModel'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Sidebar } from '../components/Sidebar'

function DashBoard() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <Sidebar />
      <div className='p-4 ml-75 min-h-screen bg-gray-100 border-2'>
      <CreateContentModel open={modalOpen} onClose = {()=>{
        setModalOpen(false);
      }} />
      <div className="flex justify-end gap-4">
        <Button onClick={() => {
          setModalOpen(true)
        }} variant='primary' text = 'Add Content' startIcon={<PlusIcon />} />
        <Button variant='secondary' text = 'Share Brain' startIcon={<ShareIcon />} />
      </div>
      
      <div className="flex gap-4">
        <Card type="twitter" title="twitter feed" link="https://x.com/DramaIsMyAura/status/2036352476178424241" />
        <Card type="youtube" title="youtube feed" link="https://www.youtube.com/watch?v=AV7Uh6d5vIg" />
      </div>
      
      </div>
    </div>
    
  )
}

export default DashBoard