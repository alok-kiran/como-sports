"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Trophy, 
  Calendar, 
  MapPin, 
  Star,
  ChevronRight,
  Play
} from "lucide-react"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userData, setUserData] = useState<any>(null)

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("auth_token") || sessionStorage.getItem("auth_token")
    const userDataStr = localStorage.getItem("user_data") || sessionStorage.getItem("user_data")
    
    setIsAuthenticated(!!token)
    if (userDataStr) {
      try {
        setUserData(JSON.parse(userDataStr))
      } catch (error) {
        console.error("Error parsing user data:", error)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 dark:from-green-950 dark:via-slate-900 dark:to-green-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 lg:px-8">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-green-800 dark:text-green-200">
            Como Sports
          </span>
        </div>
        
        {!isAuthenticated ? (
          <div className="flex items-center space-x-4">
            <Link href="/signin">
              <Button variant="ghost" className="text-green-700 hover:text-green-800">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Join Team
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div className="text-sm">
                <div className="font-medium text-green-800 dark:text-green-200">
                  Welcome, {userData?.content?.user?.datas?.name?.value || 'User'}!
                </div>
                <div className="text-green-600 dark:text-green-400">
                  {userData?.content?.user?.ids?.email?.value}
                </div>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={() => {
                localStorage.removeItem("auth_token")
                localStorage.removeItem("user_data")
                sessionStorage.removeItem("auth_token")
                sessionStorage.removeItem("user_data")
                setIsAuthenticated(false)
                setUserData(null)
              }}
              className="text-green-700 border-green-600 hover:bg-green-50"
            >
              Logout
            </Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
            <div className="mt-10 sm:mt-16 lg:mt-24">
              <Badge className="inline-flex items-center space-x-2 bg-green-100 text-green-800 border-green-200">
                <Star className="w-4 h-4" />
                <span>Champions League 2024</span>
              </Badge>
            </div>
            
            <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
              {isAuthenticated ? (
                <>
                  Welcome back,
                  <span className="text-green-600 block">{userData?.content?.user?.datas?.name?.value || 'Champion'}!</span>
                </>
              ) : (
                <>
                  Welcome to 
                  <span className="text-green-600 block">Como Sports FC</span>
                </>
              )}
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
              {isAuthenticated ? (
                <>
                  Ready for your next training session? Check out the latest team updates, 
                  upcoming matches, and connect with your teammates. Your football journey continues here!
                </>
              ) : (
                <>
                  Join the most passionate football community in Como. Train with professional coaches, 
                  compete in local leagues, and be part of a winning tradition that spans generations.
                </>
              )}
            </p>

            <div className="mt-8 flex items-center space-x-6 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-green-600" />
                <span>250+ Active Members</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-green-600" />
                <span>15 Trophies Won</span>
              </div>
            </div>

            {!isAuthenticated ? (
              <div className="mt-10 flex items-center gap-x-6">
                <Link href="/register">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                    Join Our Team
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/signin">
                  <Button variant="outline" size="lg" className="border-green-600 text-green-600 hover:bg-green-50">
                    Member Login
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="mt-10 flex flex-col gap-4">
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-4 border border-green-200">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Your Profile</h3>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Name:</span>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {userData?.content?.user?.datas?.name?.value} {userData?.content?.user?.datas?.surname?.value}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Email:</span>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {userData?.content?.user?.ids?.email?.value}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Birthday:</span>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {userData?.content?.user?.datas?.birthday?.value || 'Not provided'}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Country:</span>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {userData?.content?.user?.datas?.country?.value || 'Not specified'}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Status:</span>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {userData?.content?.user?.confirmed ? (
                          <span className="text-green-600">✓ Confirmed</span>
                        ) : (
                          <span className="text-amber-600">Pending</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Member ID:</span>
                      <div className="font-medium text-slate-900 dark:text-white text-xs">
                        {userData?.content?.user?.ids?.pulse_id?.value?.substring(0, 16) || 'N/A'}...
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-x-4">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                    View Training Schedule
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="lg" className="border-green-600 text-green-600 hover:bg-green-50">
                    Team Chat
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
            <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <div className="relative">
                {/* Stadium Background */}
                <div className="w-[76rem] h-[42rem] bg-gradient-to-r from-green-400 to-green-600 rounded-2xl shadow-2xl relative overflow-hidden">
                  {/* Soccer Field Lines */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full relative">
                      {/* Center Circle */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-white rounded-full"></div>
                      {/* Center Line */}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-full bg-white"></div>
                      {/* Goal Areas */}
                      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 w-16 h-24 border-4 border-white border-l-0"></div>
                      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 w-16 h-24 border-4 border-white border-r-0"></div>
                    </div>
                  </div>
                  
                  {/* Team Stats Overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6">
                      <div className="grid grid-cols-3 gap-6 text-center">
                        <div>
                          <div className="text-2xl font-bold text-green-600">2024</div>
                          <div className="text-sm text-slate-600">Founded</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600">15</div>
                          <div className="text-sm text-slate-600">Championships</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600">250+</div>
                          <div className="text-sm text-slate-600">Members</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Play Button */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Button 
                      size="lg" 
                      className="w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white/30"
                    >
                      <Play className="w-8 h-8 text-white ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Info Cards */}
        <div className="mx-auto max-w-7xl px-6 pb-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <Calendar className="w-8 h-8 text-green-600" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Next Match</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">vs Milan FC - Dec 15</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="w-8 h-8 text-green-600" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Training Ground</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Como Stadium Complex</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <Users className="w-8 h-8 text-green-600" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Youth Academy</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Ages 6-18 Welcome</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
