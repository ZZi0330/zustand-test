"use client"

import React, { useEffect, useMemo } from 'react'
import Task from './task';
import { Status, useTaskStore } from '@/lib/store';

const Column = ({
    title,
    status,
}: {
    title: string;
    status: Status;
}) => {
    const tasks = useTaskStore(state => state.tasks);

    const filteredTasks = useMemo(
        () => tasks.filter(task => task.status === status),
        [tasks, status]);


    const draggedTask = useTaskStore(state => state.draggedTask)
    const updateTask = useTaskStore(state => state.updateTask)
    const dragTask = useTaskStore(state => state.dragTask)

    useEffect(() => {
     useTaskStore.persist.rehydrate()
    }, [])


    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {

        if (!draggedTask) return;
        updateTask(draggedTask, status);
        dragTask(null);
    }

    return (
        <section className='h-[600px] flex-1 text-center'>
            <h2>{title}</h2>

            <div className='mt-4 h-full w-full flex-1 rounded-xl bg-gray-400/50 p-4'
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
            >
                <div className='flex flex-col gap-4'>
                    {
                        filteredTasks.map(task => (
                            <Task key={task.id} {...task} />
                        ))
                    }

                </div>
            </div>

        </section>
    )
}

export default Column