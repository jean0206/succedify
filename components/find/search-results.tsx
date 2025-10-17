"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Mail, Briefcase, GraduationCap, Award, TrendingUp } from "lucide-react"

interface SearchResult {
  name: string
  email: string
  position: string
  department: string
  skills: string
  experience: string
  education: string
  matchScore: number
  matchReasons: string[]
}

interface SearchResultsProps {
  results: SearchResult[]
  searchQuery: {
    position: string
    department: string
    requiredSkills: string
    description: string
  }
  onNewSearch: () => void
}

export function SearchResults({ results, searchQuery, onNewSearch }: SearchResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 dark:text-green-400"
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400"
    return "text-orange-600 dark:text-orange-400"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent Match"
    if (score >= 60) return "Good Match"
    return "Potential Match"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Search Results</h3>
          <p className="text-sm text-muted-foreground">
            Found {results.length} candidate{results.length !== 1 ? "s" : ""} for {searchQuery.position}
          </p>
        </div>
        <Button variant="outline" onClick={onNewSearch}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          New Search
        </Button>
      </div>

      {results.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No matching candidates found</p>
            <p className="text-xs text-muted-foreground mt-1">Try adjusting your search criteria</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {results.map((result, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader className="bg-muted/30">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{result.name}</CardTitle>
                      <Badge variant="secondary">Rank #{index + 1}</Badge>
                    </div>
                    <CardDescription className="flex items-center gap-2">
                      <Mail className="h-3 w-3" />
                      {result.email}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getScoreColor(result.matchScore)}`}>{result.matchScore}%</div>
                    <p className="text-xs text-muted-foreground">{getScoreLabel(result.matchScore)}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                      <TrendingUp className="h-3 w-3" />
                      Match Score
                    </Label>
                    <Progress value={result.matchScore} className="h-2" />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                        <Briefcase className="h-3 w-3" />
                        Current Position
                      </Label>
                      <p className="text-sm font-medium">{result.position}</p>
                      {result.department && <p className="text-xs text-muted-foreground">{result.department}</p>}
                    </div>

                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                        <Award className="h-3 w-3" />
                        Experience
                      </Label>
                      <p className="text-sm font-medium">{result.experience || "Not specified"}</p>
                    </div>
                  </div>

                  {result.skills && (
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2">Skills</Label>
                      <div className="flex flex-wrap gap-2">
                        {result.skills.split(",").map((skill, i) => (
                          <Badge key={i} variant="outline">
                            {skill.trim()}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {result.education && (
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                        <GraduationCap className="h-3 w-3" />
                        Education
                      </Label>
                      <p className="text-sm">{result.education}</p>
                    </div>
                  )}

                  {result.matchReasons.length > 0 && (
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2">Why This Candidate?</Label>
                      <ul className="space-y-1">
                        {result.matchReasons.map((reason, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1">
                      View Full Profile
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Contact Candidate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`block font-medium ${className || ""}`}>{children}</div>
}
