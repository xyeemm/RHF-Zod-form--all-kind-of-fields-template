import Home from './pages/Home'
import { Toaster, toast } from 'sonner'
const App = () => {
	return (
		<div>
			<Home />
			<button onClick={() => toast('Hello from Sonner!')}>Show Toast</button>
			<Toaster />
		</div>
	)
}

export default App
