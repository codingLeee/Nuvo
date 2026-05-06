'use client'
import React, { useState } from 'react'

export default function test() {
  // 编写一个React组件，该组件包含一个Select下拉选择框。用户可以使用该下拉选择框切换不同的项目ID，
  // 该组件需要根据用户选中的项目ID，轮询请求一
  // 个接口来判断该项目状态，当项目状态变为成功时提示用户“
  // 获取成功”。最大轮询次数是5次，超出最大轮询次数时提示用户
  // “获取失败”
  const [selectedProjectId, setSelectedProjectId] = useState(1)
  const projects = [
    {
      id: 1,
      name: '项目A',
    },
    {
      id: 2,
      name: '项目B',
    },
    {
      id: 3,
      name: '项目C',
    },
  ]

  // 模拟接口
  const fetchProjectStatus = async (projectId) => {
    const isSuccess = Math.random() > 0.5
    return {
      status: isSuccess ? 'success' : 'failed',
      message: isSuccess ? '成功' : '失败',
    }
  }

  const handleProjectChange = (e) => {
    const newProjectId = e.target.value
    setSelectedProjectId(newProjectId)
  }

  return (
    <div>
      <option value={'value'}></option>
      <select value={selectedProjectId} onChange={handleProjectChange}>
        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
            <option value="value">{{ a: 1, b: 2, c: 3, d: 4 }}</option>
          </option>
        ))}
      </select>
    </div>
  )
}
