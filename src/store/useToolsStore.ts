import { create } from 'zustand'
import { AITool, ToolCategory } from '@/types'

interface ToolsStore {
  tools: AITool[]
  categories: ToolCategory[]
  selectedCategory: string | null
  isLoading: boolean
  error: string | null
  
  setTools: (tools: AITool[]) => void
  setCategories: (categories: ToolCategory[]) => void
  setSelectedCategory: (category: string | null) => void
  setIsLoading: (value: boolean) => void
  setError: (error: string | null) => void
  
  getToolsByCategory: (category: string) => AITool[]
  getToolById: (id: string) => AITool | undefined
  searchTools: (query: string) => AITool[]
}

export const useToolsStore = create<ToolsStore>((set, get) => ({
  tools: [],
  categories: [],
  selectedCategory: null,
  isLoading: false,
  error: null,
  
  setTools: (tools) => set({ tools }),
  setCategories: (categories) => set({ categories }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  
  getToolsByCategory: (category) => {
    const { tools } = get()
    return tools.filter(tool => tool.category === category)
  },
  
  getToolById: (id) => {
    const { tools } = get()
    return tools.find(tool => tool.id === id)
  },
  
  searchTools: (query) => {
    const { tools } = get()
    const lowerQuery = query.toLowerCase()
    return tools.filter(tool =>
      tool.name.toLowerCase().includes(lowerQuery) ||
      tool.description.toLowerCase().includes(lowerQuery) ||
      tool.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    )
  },
}))
