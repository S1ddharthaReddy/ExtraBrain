
import { useState } from 'react'
import '../App.css'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateContentModel } from '../components/CreateContentModel'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Sidebar } from '../components/Sidebar'
import { useContent } from '../hooks/useContent'
import axios from 'axios'
import { BACKEND_URL } from '../config'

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
        <Button onClick={async () => {
            const response = await axios.post(`${BACKEND_URL}/api/v1/brain/share`, {
              share: true
            }, {
              headers: {
                "Authorization": localStorage.getItem("token")
              }
            })
            const shareUrl = `http://localhost:5173/share/${response.data.hash }`;
            alert(shareUrl);

        }} variant='secondary' text = 'Share Brain' startIcon={<ShareIcon />} />
      </div>
      
      <div className="flex gap-4 flex-wrap">
        {
          contents.map(({type, link, title}) => <Card type = {type} link={link} title={title} /> )
        }
      </div>
      
      </div>
    </div>
    
  )
}

export default DashBoard