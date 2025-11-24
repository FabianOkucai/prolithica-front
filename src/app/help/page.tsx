"use client"
import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Search, SearchWithSuggestions } from "@/components/ui/Search"
import { EmptySearch } from "@/components/ui/EmptyState"
import { 
  QuestionMarkCircleIcon, 
  BookOpenIcon, 
  VideoCameraIcon, 
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  StarIcon,
  HandThumbUpIcon,
  HandThumbDownIcon
} from '@heroicons/react/24/outline'
import { 
  StarIcon as StarIconSolid
} from '@heroicons/react/24/solid'

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const categories = [
    { id: "all", label: "All Topics", count: 24 },
    { id: "getting-started", label: "Getting Started", count: 8 },
    { id: "attendance", label: "Attendance", count: 6 },
    { id: "documents", label: "Documents", count: 5 },
    { id: "calendar", label: "Calendar", count: 3 },
    { id: "settings", label: "Settings", count: 2 }
  ]

  const quickActions = [
    {
      title: "Getting Started Guide",
      description: "Learn the basics of using the Parliament Workflow system",
      icon: <BookOpenIcon className="w-6 h-6" />,
      color: "bg-blue-50 border-blue-100",
      href: "/help/getting-started"
    },
    {
      title: "Video Tutorials", 
      description: "Watch step-by-step video guides for common tasks",
      icon: <VideoCameraIcon className="w-6 h-6" />,
      color: "bg-purple-50 border-purple-100",
      href: "/help/videos"
    },
    {
      title: "Live Chat Support",
      description: "Get instant help from our support team",
      icon: <ChatBubbleLeftRightIcon className="w-6 h-6" />,
      color: "bg-green-50 border-green-100",
      href: "/help/chat"
    },
    {
      title: "Contact Support",
      description: "Reach out via phone or email for assistance",
      icon: <PhoneIcon className="w-6 h-6" />,
      color: "bg-orange-50 border-orange-100", 
      href: "/help/contact"
    }
  ]

  const faqs = [
    {
      id: 1,
      question: "How do I mark attendance for parliamentary sessions?",
      answer: "Navigate to the Attendance section and select the session date. You can mark attendance by clicking on individual member names or use bulk actions for multiple members.",
      category: "attendance",
      rating: 4.8,
      helpful: 156
    },
    {
      id: 2,
      question: "How can I upload and manage documents?",
      answer: "Go to the Documents section and click 'Upload Document'. You can organize documents by categories, add tags, and set access permissions for different user roles.",
      category: "documents",
      rating: 4.6,
      helpful: 142
    },
    {
      id: 3,
      question: "How do I schedule a new parliamentary session?",
      answer: "Use the Calendar section to create new events. Click 'New Event', fill in the session details, invite attendees, and set reminders.",
      category: "calendar",
      rating: 4.9,
      helpful: 198
    },
    {
      id: 4,
      question: "What user roles are available in the system?",
      answer: "The system supports multiple roles: Administrator, Speaker, MP, Clerk, and Observer. Each role has specific permissions and access levels.",
      category: "getting-started",
      rating: 4.7,
      helpful: 134
    },
    {
      id: 5,
      question: "How do I generate attendance reports?",
      answer: "Navigate to Analytics > Reports, select 'Attendance Report', choose your date range and filters, then click 'Generate Report'.",
      category: "attendance",
      rating: 4.5,
      helpful: 89
    }
  ]

  const searchSuggestions = [
    "How to mark attendance",
    "Upload documents",
    "Schedule meeting",
    "User permissions",
    "Generate reports",
    "Reset password",
    "Notification settings"
  ]

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = searchQuery === "" || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const toggleFaq = (id: number) => {
    setExpandedFaq(expandedFaq === id ? null : id)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      index < Math.floor(rating) ? (
        <StarIconSolid key={index} className="w-4 h-4 text-yellow-400" />
      ) : (
        <StarIcon key={index} className="w-4 h-4 text-gray-300" />
      )
    ))
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2 tracking-tight">
                  Help & Support
                </h1>
                <p className="text-gray-600 text-lg">
                  Find answers, tutorials, and get the help you need.
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Button size="sm" className="bg-green-600 hover:bg-green-700 rounded-3xl">
                  Contact Support
                </Button>
              </div>
            </div>

            {/* Search */}
            <div className="max-w-2xl">
              <SearchWithSuggestions
                placeholder="Search for help articles, tutorials, or FAQs..."
                value={searchQuery}
                onChange={handleSearch}
                suggestions={searchSuggestions}
                onSuggestionClick={handleSearch}
                size="lg"
                className="shadow-apple"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8 animate-slide-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">
              Quick Help
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickActions.map((action, index) => (
                <Card 
                  key={index} 
                  className={`${action.color} border-2 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer`}
                >
                  <CardContent className="p-6">
                    <div className="text-gray-700 mb-4">
                      {action.icon}
                    </div>
                    <CardTitle className="text-lg mb-2">{action.title}</CardTitle>
                    <CardDescription className="text-gray-600 mb-4">
                      {action.description}
                    </CardDescription>
                    <div className="flex items-center text-blue-600 font-medium text-sm">
                      Learn more
                      <ChevronRightIcon className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Categories Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="text-lg">Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-left transition-all duration-200 ${
                          selectedCategory === category.id
                            ? 'bg-green-50 text-green-700 font-medium border border-green-200'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span>{category.label}</span>
                        <Badge 
                          variant={selectedCategory === category.id ? 'info' : 'default'} 
                          size="sm"
                        >
                          {category.count}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* FAQ Content */}
            <div className="lg:col-span-3">
              <Card className="animate-slide-up">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">
                      Frequently Asked Questions
                    </CardTitle>
                    <Badge variant="info" size="sm">
                      {filteredFaqs.length} articles
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {filteredFaqs.length === 0 ? (
                    <EmptySearch query={searchQuery} />
                  ) : (
                    <div className="space-y-4">
                      {filteredFaqs.map((faq, index) => (
                        <div 
                          key={faq.id}
                          className="border border-gray-200 rounded-3xl overflow-hidden transition-all duration-200 hover:shadow-lg"
                        >
                          <button
                            onClick={() => toggleFaq(faq.id)}
                            className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                          >
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 mb-2">
                                {faq.question}
                              </h3>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                  {renderStars(faq.rating)}
                                  <span className="ml-1">{faq.rating}</span>
                                </div>
                                <span>{faq.helpful} people found this helpful</span>
                              </div>
                            </div>
                            <ChevronRightIcon 
                              className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                                expandedFaq === faq.id ? 'rotate-90' : ''
                              }`} 
                            />
                          </button>
                          
                          {expandedFaq === faq.id && (
                            <div className="px-6 pb-6 animate-slide-up">
                              <div className="pt-4 border-t border-gray-100">
                                <p className="text-gray-700 leading-relaxed mb-4">
                                  {faq.answer}
                                </p>
                                <div className="flex items-center gap-3">
                                  <span className="text-sm text-gray-500">Was this helpful?</span>
                                  <Button variant="ghost" size="sm" className="gap-1">
                                    <HandThumbUpIcon className="w-4 h-4" />
                                    Yes
                                  </Button>
                                  <Button variant="ghost" size="sm" className="gap-1">
                                    <HandThumbDownIcon className="w-4 h-4" />
                                    No
                                  </Button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Contact Support */}
              <Card className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-4">
                    <ChatBubbleLeftRightIcon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Still need help?
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Can't find what you're looking for? Our support team is here to help you.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button className="gap-2">
                      <ChatBubbleLeftRightIcon className="w-4 h-4" />
                      Start Live Chat
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <EnvelopeIcon className="w-4 h-4" />
                      Email Support
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
