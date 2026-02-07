'use client'

/**
 * Greeting App - Rose Garden Theme
 *
 * A warm, inviting greeting generator with personalized messages.
 * Uses the Rose Garden theme with soft pink tones and elegant typography.
 */

import { useState } from 'react'
import { callAIAgent, type NormalizedAgentResponse } from '@/lib/aiAgent'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'

// TypeScript interfaces from actual agent response
interface GreetingResult {
  greeting: string
  user_name: string
}

interface GreetingResponse extends NormalizedAgentResponse {
  result: GreetingResult
  metadata?: {
    agent_name?: string
    timestamp?: string
  }
}

// Agent configuration
const AGENT_ID = '698716c836278c48a899e77f'

export default function Home() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState<GreetingResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerateGreeting = async () => {
    if (!name.trim()) {
      setError('Please enter your name')
      return
    }

    setLoading(true)
    setError(null)
    setGreeting(null)

    try {
      const result = await callAIAgent(
        `Generate a warm greeting for ${name}`,
        AGENT_ID
      )

      if (result.success && result.response.status === 'success') {
        const response = result.response as GreetingResponse
        setGreeting(response.result)
      } else {
        setError(result.response.message || 'Failed to generate greeting')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setName('')
    setGreeting(null)
    setError(null)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) {
      handleGenerateGreeting()
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8"
      style={{
        background: 'linear-gradient(135deg, hsl(350 35% 97%) 0%, hsl(340 30% 95%) 35%, hsl(330 25% 96%) 70%, hsl(355 30% 97%) 100%)',
        fontFamily: 'Plus Jakarta Sans, Helvetica, sans-serif',
        letterSpacing: '-0.01em',
        lineHeight: '1.55'
      }}
    >
      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1
            className="text-5xl sm:text-6xl font-bold tracking-tight"
            style={{
              color: 'hsl(350 30% 10%)',
              fontFamily: 'Fraunces, Georgia, serif'
            }}
          >
            Welcome!
          </h1>
          <p
            className="text-lg"
            style={{ color: 'hsl(350 30% 30%)' }}
          >
            Enter your name to receive a personalized greeting
          </p>
        </div>

        {/* Main Card */}
        <Card
          className="backdrop-blur-md shadow-lg border-0"
          style={{
            backgroundColor: 'hsla(350 30% 96% / 0.75)',
            borderRadius: '0.875rem'
          }}
        >
          <CardContent className="p-8 space-y-6">
            {/* Input Section */}
            {!greeting && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-base font-medium"
                    style={{ color: 'hsl(350 30% 10%)' }}
                  >
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyPress={handleKeyPress}
                    maxLength={50}
                    autoFocus
                    disabled={loading}
                    className="h-12 text-base border-2 focus-visible:ring-2"
                    style={{
                      backgroundColor: 'hsl(350 30% 98%)',
                      borderColor: 'hsl(350 25% 88%)',
                      borderRadius: '0.875rem',
                      color: 'hsl(350 30% 10%)'
                    }}
                  />
                </div>

                {error && (
                  <div
                    className="p-4 rounded-lg text-sm font-medium"
                    style={{
                      backgroundColor: 'hsl(0 70% 96%)',
                      color: 'hsl(0 70% 40%)',
                      borderRadius: '0.875rem'
                    }}
                  >
                    {error}
                  </div>
                )}

                <Button
                  onClick={handleGenerateGreeting}
                  disabled={loading || !name.trim()}
                  className="w-full h-12 text-base font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                  style={{
                    backgroundColor: 'hsl(346 77% 50%)',
                    color: 'hsl(350 30% 98%)',
                    borderRadius: '0.875rem'
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Greet Me'
                  )}
                </Button>
              </div>
            )}

            {/* Greeting Display */}
            {greeting && (
              <div
                className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
              >
                <div
                  className="p-6 rounded-lg text-center space-y-4"
                  style={{
                    backgroundColor: 'hsl(350 30% 98%)',
                    border: '2px solid hsl(350 25% 88%)',
                    borderRadius: '0.875rem'
                  }}
                >
                  <div
                    className="text-2xl sm:text-3xl font-semibold leading-relaxed"
                    style={{
                      color: 'hsl(346 77% 50%)',
                      fontFamily: 'Fraunces, Georgia, serif'
                    }}
                  >
                    {greeting.greeting}
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: 'hsl(350 30% 50%)' }}
                  >
                    Greeting for {greeting.user_name}
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full text-center text-base font-medium transition-colors duration-200 hover:underline"
                  style={{
                    color: 'hsl(330 65% 45%)',
                    textDecorationColor: 'hsl(330 65% 45%)'
                  }}
                >
                  Try Another Name
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div
          className="text-center text-sm"
          style={{ color: 'hsl(350 30% 50%)' }}
        >
          Powered by AI &middot; Rose Garden Theme
        </div>
      </div>
    </div>
  )
}
