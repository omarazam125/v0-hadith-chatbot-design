"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Users, MessageSquare, TrendingUp, ExternalLink, BookOpen, BarChart3, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts"

const dailyUsageData = [
  { day: "السبت", users: 145, chats: 320 },
  { day: "الأحد", users: 230, chats: 480 },
  { day: "الإثنين", users: 310, chats: 690 },
  { day: "الثلاثاء", users: 275, chats: 540 },
  { day: "الأربعاء", users: 390, chats: 820 },
  { day: "الخميس", users: 420, chats: 950 },
  { day: "الجمعة", users: 510, chats: 1120 },
]

const monthlyData = [
  { month: "يناير", users: 1200 },
  { month: "فبراير", users: 1850 },
  { month: "مارس", users: 2400 },
  { month: "أبريل", users: 3100 },
  { month: "مايو", users: 3800 },
  { month: "يونيو", users: 4500 },
]

const topHadithTopics = [
  { topic: "الصدق", count: 1240, percentage: 28 },
  { topic: "الصدقة", count: 980, percentage: 22 },
  { topic: "بر الوالدين", count: 750, percentage: 17 },
  { topic: "الصلاة", count: 620, percentage: 14 },
  { topic: "الصيام", count: 450, percentage: 10 },
  { topic: "أخرى", count: 410, percentage: 9 },
]

const pieData = [
  { name: "الصدق", value: 1240 },
  { name: "الصدقة", value: 980 },
  { name: "بر الوالدين", value: 750 },
  { name: "الصلاة", value: 620 },
  { name: "الصيام", value: 450 },
]

const PIE_COLORS = ["#22c55e", "#16a34a", "#15803d", "#166534", "#14532d"]

const topLinksClicked = [
  { link: "الدرر السنية - حديث الصدق", clicks: 342, url: "https://dorar.net/hadith" },
  { link: "إسلام ويب - شرح حديث الصدقة", clicks: 278, url: "https://islamweb.net" },
  { link: "شبكة الألوكة - اطلبوا العلم", clicks: 215, url: "https://alukah.net" },
  { link: "فتح الباري - ابن حجر", clicks: 189, url: "https://islamweb.net" },
  { link: "شرح النووي على مسلم", clicks: 156, url: "https://islamweb.net" },
]

const statCards = [
  { label: "مستخدم هذا الشهر", value: "4,500", change: "+18.5%", icon: Users, trend: "up" },
  { label: "محادثة نشطة", value: "12,840", change: "+24.2%", icon: MessageSquare, trend: "up" },
  { label: "حديث تم البحث عنه", value: "8,320", change: "+12.8%", icon: BookOpen, trend: "up" },
  { label: "نقرة على الروابط", value: "3,180", change: "+9.4%", icon: ExternalLink, trend: "up" },
]

interface AnalyticsDashboardProps {
  isOpen: boolean
  onClose: () => void
}

export function AnalyticsDashboard({ isOpen, onClose }: AnalyticsDashboardProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/90 backdrop-blur-md z-50"
          />

          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-2 md:inset-6 lg:inset-10 bg-gradient-to-br from-card via-card to-secondary/20 border border-primary/20 rounded-3xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/30 shrink-0">
              <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X className="w-6 h-6" />
              </Button>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-foreground">لوحة التحليلات</h2>
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-secondary/40 rounded-2xl p-5 border border-border/30 group hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">{stat.change}</span>
                      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <stat.icon className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-foreground text-right">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1 text-right">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Daily Usage Chart */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <Activity className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">الاستخدام اليومي</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={dailyUsageData}>
                      <defs>
                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorChats" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f3d1f" />
                      <XAxis dataKey="day" stroke="#6b8a6b" fontSize={12} />
                      <YAxis stroke="#6b8a6b" fontSize={12} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#0d1410", border: "1px solid #1f3d1f", borderRadius: "12px", color: "#e8efe8" }}
                        labelStyle={{ color: "#22c55e" }}
                      />
                      <Area type="monotone" dataKey="users" stroke="#22c55e" fillOpacity={1} fill="url(#colorUsers)" name="مستخدمين" />
                      <Area type="monotone" dataKey="chats" stroke="#16a34a" fillOpacity={1} fill="url(#colorChats)" name="محادثات" />
                    </AreaChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* Monthly Growth */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">النمو الشهري</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f3d1f" />
                      <XAxis dataKey="month" stroke="#6b8a6b" fontSize={12} />
                      <YAxis stroke="#6b8a6b" fontSize={12} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#0d1410", border: "1px solid #1f3d1f", borderRadius: "12px", color: "#e8efe8" }}
                        labelStyle={{ color: "#22c55e" }}
                      />
                      <Bar dataKey="users" fill="#22c55e" radius={[8, 8, 0, 0]} name="مستخدمين" />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>

              {/* Topics & Links Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Topics with Pie */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">أكثر المواضيع بحثاً</h3>
                  </div>
                  <div className="flex items-center gap-6">
                    <ResponsiveContainer width="40%" height={180}>
                      <PieChart>
                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value">
                          {pieData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{ backgroundColor: "#0d1410", border: "1px solid #1f3d1f", borderRadius: "12px", color: "#e8efe8" }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex-1 space-y-3">
                      {topHadithTopics.map((topic, index) => (
                        <div key={topic.topic} className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{topic.count}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 rounded-full bg-secondary overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${topic.percentage}%`, backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }} />
                            </div>
                            <span className="text-sm text-foreground w-24 text-right">{topic.topic}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Top Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-secondary/30 rounded-2xl p-6 border border-border/30"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <ExternalLink className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">أكثر الروابط نقراً</h3>
                  </div>
                  <div className="space-y-3">
                    {topLinksClicked.map((link, index) => (
                      <motion.div
                        key={link.link}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border/20 hover:border-primary/30 transition-colors"
                      >
                        <span className="text-xs text-primary font-bold">{link.clicks}</span>
                        <div className="flex items-center gap-2 flex-1 justify-end">
                          <span className="text-sm text-foreground truncate">{link.link}</span>
                          <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-bold shrink-0">
                            {index + 1}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
