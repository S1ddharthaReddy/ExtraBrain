
import './App.css'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { PlusIcon } from './icons/PlusIcon'
import { ShareIcon } from './icons/ShareIcon'

function App() {
  

  return (
    <div className='p-4'>
      <div className="flex justify-end gap-4">
        <Button variant='primary' text = 'Add Content' startIcon={<PlusIcon />} />
        <Button variant='secondary' text = 'Share Brain' startIcon={<ShareIcon />} />
      </div>
      
      <div className="flex gap-4">
        <Card type="twitter" title="twitter feed" link="https://x.com/DramaIsMyAura/status/2036352476178424241" />
        <Card type="youtube" title="youtube feed" link="https://www.youtube.com/watch?v=AV7Uh6d5vIg" />
      </div>
      
    </div>
  )
}

export default App
