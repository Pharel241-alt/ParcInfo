import Layout from './components/layout/Layout'
import { currentUser, menuItems } from './data/mock'

function App() {
  return (
    <Layout menuItems={menuItems} user={currentUser} topbarTitle="Gestion du parc informatique">
      <div />
    </Layout>
  )
}

export default App
