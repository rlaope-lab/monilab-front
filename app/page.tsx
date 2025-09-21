// Ensure this is at the very top:
"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Activity, Cpu, HardDrive, Zap, Users } from "lucide-react";

// Mock data for demonstration
const cpuData = [
  { time: "10:00", cpu: 32, gc: 10 },
  { time: "10:05", cpu: 45, gc: 12 },
  { time: "10:10", cpu: 38, gc: 9 },
  { time: "10:15", cpu: 53, gc: 15 },
  { time: "10:20", cpu: 41, gc: 13 },
  { time: "10:25", cpu: 48, gc: 14 },
];

const heapData = [
  { time: "10:00", heapUsed: 650, heapSize: 900 },
  { time: "10:05", heapUsed: 720, heapSize: 950 },
  { time: "10:10", heapUsed: 680, heapSize: 900 },
  { time: "10:15", heapUsed: 750, heapSize: 1000 },
  { time: "10:20", heapUsed: 820, heapSize: 1050 },
  { time: "10:25", heapUsed: 780, heapSize: 1020 },
];

const metaspaceData = [
  { time: "10:00", used: 250, size: 320 },
  { time: "10:05", used: 260, size: 330 },
  { time: "10:10", used: 270, size: 340 },
  { time: "10:15", used: 290, size: 350 },
  { time: "10:20", used: 300, size: 360 },
  { time: "10:25", used: 310, size: 380 },
];

const classData = [
  { time: "10:00", totalClasses: 1200, sharedClasses: 300 },
  { time: "10:05", totalClasses: 1250, sharedClasses: 320 },
  { time: "10:10", totalClasses: 1300, sharedClasses: 340 },
  { time: "10:15", totalClasses: 1280, sharedClasses: 335 },
  { time: "10:20", totalClasses: 1320, sharedClasses: 350 },
  { time: "10:25", totalClasses: 1350, sharedClasses: 360 },
];

const threadChartData = [
  { time: "10:00", live: 65, daemon: 23, max: 120 },
  { time: "10:05", live: 68, daemon: 24, max: 120 },
  { time: "10:10", live: 71, daemon: 22, max: 120 },
  { time: "10:15", live: 70, daemon: 23, max: 120 },
  { time: "10:20", live: 69, daemon: 21, max: 120 },
  { time: "10:25", live: 71, daemon: 23, max: 120 },
];

const threadData = [
  { state: "실행중", count: 45 },
  { state: "차단됨", count: 8 },
  { state: "대기중", count: 12 },
  { state: "시간대기", count: 6 },
];

export default function MonilabDashboard() {
  const [activeTab, setActiveTab] = useState("summary");
  const [time, setTime] = useState<string>("");

  const [memoryChartTab, setMemoryChartTab] = useState<"heap" | "metaspace">(
    "heap"
  );

  useEffect(() => {
    setTime(new Date().toLocaleTimeString("ko-KR"));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Activity className="h-8 w-8 text-secondary" />
                <div>
                  <h1 className="text-2xl font-bold text-foreground">
                    MONILAB
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Intelligence Lab JVM 모니터링 솔루션
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                연결됨
              </Badge>
              <div className="text-sm text-muted-foreground">
                최근 업데이트: {time || "—"}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-6">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-5 bg-muted">
            <TabsTrigger
              value="summary"
              className="flex items-center space-x-2"
            >
              <Activity className="h-4 w-4" />
              <span>요약</span>
            </TabsTrigger>
            <TabsTrigger value="memory" className="flex items-center space-x-2">
              <HardDrive className="h-4 w-4" />
              <span>메모리</span>
            </TabsTrigger>
            <TabsTrigger value="gc" className="flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span>GC</span>
            </TabsTrigger>
            <TabsTrigger
              value="threads"
              className="flex items-center space-x-2"
            >
              <Users className="h-4 w-4" />
              <span>스레드</span>
            </TabsTrigger>
            <TabsTrigger value="system" className="flex items-center space-x-2">
              <Cpu className="h-4 w-4" />
              <span>시스템</span>
            </TabsTrigger>
          </TabsList>

          {/* Summary Tab */}
          <TabsContent value="summary" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    힙 메모리
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">
                    1.2GB
                  </div>
                  <Progress value={75} className="mt-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    75% 사용중
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Non-힙 메모리
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">
                    256MB
                  </div>
                  <Progress value={32} className="mt-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    32% 사용중
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    GC 횟수
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">147</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    최근 1시간
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    활성 스레드
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">71</div>
                  <p className="text-xs text-muted-foreground mt-1">총 120개</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>CPU 사용률</CardTitle>
                  <CardDescription>
                    프로세스 및 GC CPU 사용률 추이
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cpuData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="time"
                          stroke="hsl(var(--muted-foreground))"
                        />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="cpu"
                          stroke="#4F46E5"
                          strokeWidth={2}
                          name="CPU"
                        />
                        <Line
                          type="monotone"
                          dataKey="gc"
                          stroke="#16A34A"
                          strokeWidth={2}
                          name="GC"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex items-center justify-between">
                  <div>
                    <CardTitle>메모리 사용량</CardTitle>
                    <CardDescription>사용량과 최대 크기</CardDescription>
                  </div>
                  <Tabs
                    value={memoryChartTab}
                    onValueChange={(v) =>
                      setMemoryChartTab(v as "heap" | "metaspace")
                    }
                    className="bg-muted p-1 rounded"
                  >
                    <TabsList className="grid grid-cols-2">
                      <TabsTrigger value="heap">힙</TabsTrigger>
                      <TabsTrigger value="metaspace">메타스페이스</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent>
                  <div className="h-[180px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {memoryChartTab === "heap" ? (
                        <AreaChart data={heapData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="hsl(var(--border))"
                          />
                          <XAxis dataKey="time" stroke="#ffs" />
                          <YAxis stroke="#000" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "rgba(0, 0, 0, 0.8)",
                              border: "1px solid #000",
                              borderRadius: "8px",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="heapUsed"
                            stroke="#fff"
                            fill="#1e7df1"
                            name="사용량(MB)"
                          />
                          <Area
                            type="monotone"
                            dataKey="heapSize"
                            stroke="#fff"
                            fill="#e49f26"
                            fillOpacity={0.3}
                            name="최대 크기(MB)"
                          />
                        </AreaChart>
                      ) : (
                        <AreaChart data={metaspaceData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="hsl(var(--border))"
                          />
                          <XAxis
                            dataKey="time"
                            stroke="hsl(var(--muted-foreground))"
                          />
                          <YAxis stroke="hsl(var(--muted-foreground))" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="used"
                            stroke="hsl(var(--chart-3))"
                            fill="hsl(var(--chart-3))"
                            fillOpacity={0.6}
                            name="사용량(MB)"
                          />
                          <Area
                            type="monotone"
                            dataKey="size"
                            stroke="hsl(var(--chart-4))"
                            fill="hsl(var(--chart-4))"
                            fillOpacity={0.3}
                            name="최대 크기(MB)"
                          />
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>클래스 로드 현황</CardTitle>
                  <CardDescription>총 로드/공유 클래스 수</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[180px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={classData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="time"
                          stroke="hsl(var(--muted-foreground))"
                        />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="totalClasses"
                          stroke="#4F46E5"
                          strokeWidth={2}
                          name="총 클래스"
                        />
                        <Line
                          type="monotone"
                          dataKey="sharedClasses"
                          stroke="#16A34A"
                          strokeWidth={2}
                          name="공유 클래스"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>스레드 현황</CardTitle>
                  <CardDescription>
                    최대 스레드/활성/데몬(백그라운드)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[180px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={threadChartData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="time"
                          stroke="hsl(var(--muted-foreground))"
                        />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="live"
                          stroke="#4F46E5"
                          strokeWidth={2}
                          name="활성"
                        />
                        <Line
                          type="monotone"
                          dataKey="daemon"
                          stroke="#16A34A"
                          strokeWidth={2}
                          name="데몬"
                        />
                        <Line
                          type="monotone"
                          dataKey="max"
                          stroke="#000000"
                          strokeWidth={2}
                          name="최대"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Memory Tab */}
          <TabsContent value="memory" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>힙 메모리 영역</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Eden 영역</span>
                      <span>512MB / 800MB</span>
                    </div>
                    <Progress value={64} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Survivor 영역</span>
                      <span>64MB / 100MB</span>
                    </div>
                    <Progress value={64} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Old 영역</span>
                      <span>624MB / 700MB</span>
                    </div>
                    <Progress value={89} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Non-힙 메모리</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>메타스페이스</span>
                      <span>128MB / 256MB</span>
                    </div>
                    <Progress value={50} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>JIT 컴파일러 코드 캐시</span>
                      <span>64MB / 128MB</span>
                    </div>
                    <Progress value={50} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>
                        다이렉트 메모리
                        <span className="relative inline-block ml-1 w-4 h-4 text-gray-500 bg-gray-200 rounded-full text-center text-xs leading-4 cursor-default select-none group">
                          i
                          <span className="absolute left-full top-1/2 ml-2 -translate-y-1/2 hidden w-max whitespace-nowrap rounded bg-white px-2 py-1 text-black text-xs shadow-sm group-hover:block">
                            다이렉트 메모리(Direct Memory)는 JVM Heap
                            외부(native method stack) 메모리를 의미합니다.
                          </span>
                        </span>
                      </span>
                      <span>32MB / 64MB</span>
                    </div>
                    <Progress value={50} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* GC Tab */}
          <TabsContent value="gc" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>GC 통계</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      마이너 GC 횟수
                    </span>
                    <span className="font-medium">124</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      메이저 GC 횟수
                    </span>
                    <span className="font-medium">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      평균 스탑더월드(일시정지) 시간
                    </span>
                    <span className="font-medium">18ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      총 GC 실행 시간
                    </span>
                    <span className="font-medium">2.4초</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>GC 알고리즘</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Young 영역(마이너)
                    </span>
                    <Badge variant="secondary">G1GC</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Old 영역(메이저)
                    </span>
                    <Badge variant="secondary">G1GC</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Threads Tab */}
          <TabsContent value="threads" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>스레드 상태</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={threadData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="state"
                          stroke="hsl(var(--muted-foreground))"
                        />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="count" fill="hsl(var(--chart-1))" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>스레드 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      활성 스레드
                    </span>
                    <span className="font-medium">71</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      데몬(백그라운드) 스레드
                    </span>
                    <span className="font-medium">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      최대 스레드
                    </span>
                    <span className="font-medium">120</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      데드락
                    </span>
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800"
                    >
                      없음
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>CPU 사용률</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>프로세스 CPU</span>
                      <span>45%</span>
                    </div>
                    <Progress value={45} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>시스템 CPU</span>
                      <span>68%</span>
                    </div>
                    <Progress value={68} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>시스템 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      JVM 버전
                    </span>
                    <span className="font-medium">OpenJDK 17.0.2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      운영체제
                    </span>
                    <span className="font-medium">Linux x86_64</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      가용 메모리
                    </span>
                    <span className="font-medium">8GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      프로세서
                    </span>
                    <span className="font-medium">4 cores</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
