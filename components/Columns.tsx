import React from 'react'
import Column from './Column'
import NewTodoDialog from './new-todo-dialog.tsx'

const Columns = () => {
    return (
        <div>
         <NewTodoDialog />
          <section className='mt-10 flex gap-6 lg-gap-12'>
      
              <Column title='未开始' status='TODO' />
              <Column title='进行中' status='IN_PROGRESS' />
              <Column title='完成' status='DONE' />   

           
        </section>   
        </div>
       
    )
}

export default Columns