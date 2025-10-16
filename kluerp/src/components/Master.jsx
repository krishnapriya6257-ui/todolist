import React from 'react'
import {Link,Route,Routes} from 'react-router-dom'

import Kids from './Kids'
import Electronics from './Electronics'
import Fashion from './Fashion'

const Master = () => {
  return (
    <div>
        <Link to= '/electronics'>Electronics:</Link> 


        <Routes>
            <Route path='/electronics' element={<Electronics></Electronics>}></Route>

        </Routes>
    </div>
  )
}

export default Master
