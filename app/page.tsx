'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import {
  FiZap,
  FiRefreshCw,
  FiDownload,
  FiCopy,
  FiCheckCircle,
  FiAlertCircle,
  FiChevronDown,
  FiChevronUp,
  FiFilter,
  FiAward,
} from 'react-icons/fi'
import { MdConstruction } from 'react-icons/md'

interface CalculationResult {
  architecture: {
    agent_count: number
    kb_count: number
    tool_count: number
    description: string
  }
  costs: {
    agents: { quantity: number; unit_cost: number; total: number }
    knowledge_base: { quantity: number; unit_cost: number; total: number }
    tools: { quantity: number; unit_cost: number; total: number }
    usage_tier: { tier: string; cost: number }
    rai: { enabled: boolean; cost: number }
    model_usage: {
      model: string
      input_tokens: number
      output_tokens: number
      cost: number
    }
    total_monthly: number
  }
  summary: {
    problem: string
    agents_needed: number
    estimated_monthly_cost: number
    model_selected: string
  } | null
}

const EXAMPLE_PROMPTS = [
  'Customer support bot with KB',
  'HR onboarding assistant with document KB and Slack notifications',
  'Lead qualification agent with CRM integration',
  'Document processing workflow with email notifications',
  'Multi-language customer service agent',
]

export default function CostCalculatorPage() {
  const [problemStatement, setProblemStatement] = useState('')
  const [usageTier, setUsageTier] = useState('Medium')
  const [modelPreference, setModelPreference] = useState('GPT-4.1')
  const [includeRai, setIncludeRai] = useState(false)
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(Math.max(textarea.scrollHeight, 120), 300)}px`
    }
  }, [problemStatement])

  const handleExampleSelect = (example: string) => {
    setProblemStatement(example)
    setError('')
  }

  const validateInput = (): boolean => {
    if (problemStatement.length < 20) {
      setError('Problem statement must be at least 20 characters')
      return false
    }
    if (problemStatement.length > 500) {
      setError('Problem statement must not exceed 500 characters')
      return false
    }
    return true
  }

  const handleCalculate = async () => {
    if (!validateInput()) {
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/calculate-costs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemStatement,
          usageTier,
          modelPreference,
          includeRai,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to calculate costs')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('Failed to calculate costs. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setProblemStatement('')
    setUsageTier('Medium')
    setModelPreference('GPT-4.1')
    setIncludeRai(false)
    setResult(null)
    setError('')
    setExpanded(false)
  }

  const handleCopyToClipboard = () => {
    if (!result) return
    const text = `Lyzr Cost Calculator Results
Problem: ${result.summary?.problem || problemStatement}
Agents: ${result.architecture.agent_count}
Knowledge Bases: ${result.architecture.kb_count}
Tools: ${result.architecture.tool_count}
Model: ${result.summary?.model_selected || modelPreference}
Estimated Monthly Cost: $${result.costs.total_monthly.toFixed(2)}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExportPdf = () => {
    if (!result) return
    const content = `
LYZR COST CALCULATOR REPORT
Generated: ${new Date().toLocaleDateString()}

PROBLEM STATEMENT
${result.summary?.problem || problemStatement}

ARCHITECTURE SUMMARY
- Agents Required: ${result.architecture.agent_count}
- Knowledge Bases: ${result.architecture.kb_count}
- Tools/Integrations: ${result.architecture.tool_count}

COST BREAKDOWN
Agents: ${result.architecture.agent_count} x $${result.costs.agents.unit_cost} = $${result.costs.agents.total}
Knowledge Base: ${result.architecture.kb_count} x $${result.costs.knowledge_base.unit_cost} = $${result.costs.knowledge_base.total}
Tools: ${result.architecture.tool_count} x $${result.costs.tools.unit_cost} = $${result.costs.tools.total}
Usage Tier (${result.costs.usage_tier.tier}): $${result.costs.usage_tier.cost}
RAI (${result.costs.rai.enabled ? 'Enabled' : 'Disabled'}): $${result.costs.rai.cost}
Model Tokens: $${result.costs.model_usage.cost}

TOTAL MONTHLY COST: $${result.costs.total_monthly}

MODEL USAGE ESTIMATE
- Model: ${result.costs.model_usage.model}
- Input Tokens: ${result.costs.model_usage.input_tokens.toLocaleString()}
- Output Tokens: ${result.costs.model_usage.output_tokens.toLocaleString()}
`
    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
    )
    element.setAttribute(
      'download',
      `lyzr-cost-report-${new Date().toISOString().split('T')[0]}.txt`
    )
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="min-h-screen bg-gradient-fade">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <MdConstruction className="h-8 w-8 text-blue-accent" />
            <h1 className="text-3xl font-bold text-white">Lyzr Cost Calculator</h1>
          </div>
          <p className="text-slate-400">Calculate optimal agent architecture and estimated platform costs</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Input Form */}
          <div className="lg:col-span-1 space-y-6">
            {/* Problem Input Card */}
            <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FiAward className="h-5 w-5 text-blue-accent" />
                  Problem Statement
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Describe your use case (20-500 characters)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Textarea
                    ref={textareaRef}
                    placeholder="Enter your problem statement..."
                    value={problemStatement}
                    onChange={(e) => {
                      setProblemStatement(e.target.value)
                      setError('')
                    }}
                    className="resize-none border-slate-600 bg-slate-900 text-white placeholder-slate-500 focus:ring-blue-accent min-h-[120px]"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>{problemStatement.length} / 500</span>
                    {problemStatement.length < 20 && (
                      <span className="text-amber-500">Minimum 20 characters required</span>
                    )}
                  </div>
                </div>

                {/* Example Prompts Dropdown */}
                <div className="space-y-2">
                  <Label className="text-slate-200 text-sm">Quick Examples</Label>
                  <Select onValueChange={handleExampleSelect}>
                    <SelectTrigger className="border-slate-600 bg-slate-900 text-white">
                      <SelectValue placeholder="Select an example..." />
                    </SelectTrigger>
                    <SelectContent className="border-slate-600 bg-slate-800">
                      {EXAMPLE_PROMPTS.map((prompt) => (
                        <SelectItem key={prompt} value={prompt} className="text-white">
                          {prompt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Configuration Panel */}
            <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FiFilter className="h-5 w-5 text-blue-accent" />
                  Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Usage Tier */}
                <div className="space-y-3">
                  <Label className="text-white text-sm font-medium">Usage Tier</Label>
                  <RadioGroup value={usageTier} onValueChange={setUsageTier}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/30 cursor-pointer">
                      <RadioGroupItem value="Low" id="tier-low" className="text-blue-accent" />
                      <Label htmlFor="tier-low" className="cursor-pointer text-slate-300 flex-1">
                        <span className="font-medium">Low</span>
                        <span className="text-xs text-slate-400"> - 100 requests/month</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/30 cursor-pointer">
                      <RadioGroupItem value="Medium" id="tier-medium" className="text-blue-accent" />
                      <Label htmlFor="tier-medium" className="cursor-pointer text-slate-300 flex-1">
                        <span className="font-medium">Medium</span>
                        <span className="text-xs text-slate-400"> - 1,000 requests/month</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/30 cursor-pointer">
                      <RadioGroupItem value="High" id="tier-high" className="text-blue-accent" />
                      <Label htmlFor="tier-high" className="cursor-pointer text-slate-300 flex-1">
                        <span className="font-medium">High</span>
                        <span className="text-xs text-slate-400"> - 10,000 requests/month</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Model Preference */}
                <div className="space-y-2">
                  <Label htmlFor="model" className="text-white text-sm font-medium">
                    Model Preference
                  </Label>
                  <Select value={modelPreference} onValueChange={setModelPreference}>
                    <SelectTrigger id="model" className="border-slate-600 bg-slate-900 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-slate-600 bg-slate-800">
                      <SelectItem value="GPT-4.1" className="text-white">
                        GPT-4.1
                      </SelectItem>
                      <SelectItem value="GPT-5" className="text-white">
                        GPT-5
                      </SelectItem>
                      <SelectItem value="GPT-5 Mini" className="text-white">
                        GPT-5 Mini
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* RAI Checkbox */}
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/30">
                  <Checkbox
                    id="rai"
                    checked={includeRai}
                    onCheckedChange={(checked) => setIncludeRai(checked === true)}
                    className="border-slate-600 text-blue-accent"
                  />
                  <Label htmlFor="rai" className="cursor-pointer text-slate-300">
                    <span className="font-medium">Include RAI (Responsible AI)</span>
                    <p className="text-xs text-slate-400">+$5/month</p>
                  </Label>
                </div>
              </CardContent>
            </Card>

            {/* Calculate Button */}
            <Button
              onClick={handleCalculate}
              disabled={loading || problemStatement.length < 20}
              className="w-full bg-blue-accent hover:bg-[#0052CC] text-white font-semibold py-6 text-lg shadow-lg"
            >
              {loading ? (
                <>
                  <FiZap className="mr-2 h-5 w-5 animate-spin" />
                  Calculating...
                </>
              ) : (
                <>
                  <FiZap className="mr-2 h-5 w-5" />
                  Calculate Costs
                </>
              )}
            </Button>

            {/* Error Alert */}
            {error && (
              <Alert className="border-red-900/50 bg-red-900/20 text-red-400">
                <FiAlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2 space-y-6">
            {loading ? (
              <>
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg">
                  <CardHeader>
                    <Skeleton className="h-6 w-32 bg-slate-700" />
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Skeleton className="h-4 w-full bg-slate-700" />
                    <Skeleton className="h-4 w-3/4 bg-slate-700" />
                  </CardContent>
                </Card>
              </>
            ) : result ? (
              <>
                {/* Architecture Summary Card */}
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <FiAward className="h-5 w-5 text-blue-accent" />
                      Architecture Summary
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      {result.architecture.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-slate-700/30 border border-slate-600">
                        <div className="text-2xl font-bold text-blue-accent">
                          {result.architecture.agent_count}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Agents</div>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-700/30 border border-slate-600">
                        <div className="text-2xl font-bold text-blue-accent">
                          {result.architecture.kb_count}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Knowledge Bases</div>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-700/30 border border-slate-600">
                        <div className="text-2xl font-bold text-blue-accent">
                          {result.architecture.tool_count}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Tools</div>
                      </div>
                    </div>

                    {/* Architecture Flow Diagram */}
                    <div className="mt-6 p-4 rounded-lg bg-gradient-to-br from-slate-700/20 to-slate-800/20 border border-slate-600">
                      <div className="flex items-center justify-between text-sm text-slate-300">
                        <div className="text-center">
                          <div className="text-xs text-slate-500 mb-2">Input</div>
                          <div className="text-2xl">📝</div>
                        </div>
                        <div className="flex-1 mx-2 h-0.5 bg-gradient-to-r from-blue-accent/30 to-blue-accent/0"></div>
                        <div className="text-center">
                          <div className="text-xs text-slate-500 mb-2">{result.architecture.agent_count} Agent{result.architecture.agent_count > 1 ? 's' : ''}</div>
                          <div className="text-2xl">🤖</div>
                        </div>
                        {result.architecture.kb_count > 0 && (
                          <>
                            <div className="flex-1 mx-2 h-0.5 bg-gradient-to-r from-blue-accent/0 to-blue-accent/30"></div>
                            <div className="text-center">
                              <div className="text-xs text-slate-500 mb-2">KB</div>
                              <div className="text-2xl">📚</div>
                            </div>
                          </>
                        )}
                        <div className="flex-1 mx-2 h-0.5 bg-gradient-to-r from-blue-accent/30 to-blue-accent/0"></div>
                        <div className="text-center">
                          <div className="text-xs text-slate-500 mb-2">Output</div>
                          <div className="text-2xl">✓</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Cost Breakdown Table */}
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <FiAward className="h-5 w-5 text-blue-accent" />
                      Cost Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {/* Agents */}
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/20 transition-colors even:bg-slate-700/10">
                        <div>
                          <div className="font-medium text-white text-sm">Agents</div>
                          <div className="text-xs text-slate-400">
                            {result.costs.agents.quantity} x ${result.costs.agents.unit_cost}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-accent">
                            ${result.costs.agents.total}
                          </div>
                        </div>
                      </div>

                      {/* Knowledge Base */}
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/20 transition-colors even:bg-slate-700/10">
                        <div>
                          <div className="font-medium text-white text-sm">Knowledge Base</div>
                          <div className="text-xs text-slate-400">
                            {result.costs.knowledge_base.quantity} x ${result.costs.knowledge_base.unit_cost}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-accent">
                            ${result.costs.knowledge_base.total}
                          </div>
                        </div>
                      </div>

                      {/* Tools */}
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/20 transition-colors even:bg-slate-700/10">
                        <div>
                          <div className="font-medium text-white text-sm">Tools/Integrations</div>
                          <div className="text-xs text-slate-400">
                            {result.costs.tools.quantity} x ${result.costs.tools.unit_cost}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-accent">
                            ${result.costs.tools.total}
                          </div>
                        </div>
                      </div>

                      {/* Usage Tier */}
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/20 transition-colors even:bg-slate-700/10">
                        <div>
                          <div className="font-medium text-white text-sm">Usage Tier</div>
                          <div className="text-xs text-slate-400">{result.costs.usage_tier.tier}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-accent">
                            ${result.costs.usage_tier.cost}
                          </div>
                        </div>
                      </div>

                      {/* Model Usage */}
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/20 transition-colors even:bg-slate-700/10">
                        <div>
                          <div className="font-medium text-white text-sm">Model Tokens</div>
                          <div className="text-xs text-slate-400">{result.costs.model_usage.model}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-accent">
                            ${result.costs.model_usage.cost.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      {/* RAI */}
                      {result.costs.rai.enabled && (
                        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/20 transition-colors even:bg-slate-700/10">
                          <div>
                            <div className="font-medium text-white text-sm">RAI (Responsible AI)</div>
                            <div className="text-xs text-slate-400">Enhanced safety</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-blue-accent">
                              ${result.costs.rai.cost}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Separator */}
                      <div className="my-3 border-t border-slate-600"></div>

                      {/* Total */}
                      <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-blue-accent/10 to-slate-800/50 border border-blue-accent/30">
                        <div>
                          <div className="font-bold text-white text-lg">Total Monthly Cost</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-accent text-2xl">
                            ${result.costs.total_monthly.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Model Usage Card */}
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <FiZap className="h-5 w-5 text-blue-accent" />
                      Model Usage Estimate
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-3 rounded-lg bg-slate-700/30 border border-slate-600">
                        <div className="text-xs text-slate-400 mb-1">Model</div>
                        <div className="font-bold text-white">
                          {result.costs.model_usage.model}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-700/30 border border-slate-600">
                        <div className="text-xs text-slate-400 mb-1">Input Tokens</div>
                        <div className="font-bold text-blue-accent">
                          {result.costs.model_usage.input_tokens.toLocaleString()}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-700/30 border border-slate-600">
                        <div className="text-xs text-slate-400 mb-1">Output Tokens</div>
                        <div className="font-bold text-blue-accent">
                          {result.costs.model_usage.output_tokens.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-gradient-to-r from-slate-700/30 to-slate-800 border border-slate-600">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">Token Cost</span>
                        <span className="font-bold text-blue-accent">
                          ${result.costs.model_usage.cost.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Assumptions Disclosure */}
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg">
                  <CardHeader className="cursor-pointer" onClick={() => setExpanded(!expanded)}>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <FiAlertCircle className="h-5 w-5 text-blue-accent" />
                        Assumptions
                      </span>
                      {expanded ? (
                        <FiChevronUp className="h-5 w-5 text-slate-400" />
                      ) : (
                        <FiChevronDown className="h-5 w-5 text-slate-400" />
                      )}
                    </CardTitle>
                  </CardHeader>
                  {expanded && (
                    <CardContent className="pt-0 text-sm text-slate-300 space-y-2">
                      <p>The following assumptions were used in this calculation:</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-400">
                        <li>Pricing based on selected usage tier and model</li>
                        <li>
                          Token estimates assume ~{result.costs.model_usage.input_tokens.toLocaleString()} input and{' '}
                          {result.costs.model_usage.output_tokens.toLocaleString()} output tokens per month
                        </li>
                        <li>Architecture assumes best practices for your use case</li>
                        <li>Actual costs may vary based on real usage patterns</li>
                        <li>Pricing does not include additional services or support tiers</li>
                        {result.costs.rai.enabled && (
                          <li>RAI pricing includes enhanced safety guardrails</li>
                        )}
                      </ul>
                    </CardContent>
                  )}
                </Card>

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <Button
                    onClick={handleCopyToClipboard}
                    variant="outline"
                    className="border-slate-600 text-blue-accent hover:bg-slate-700/50"
                  >
                    {copied ? (
                      <>
                        <FiCheckCircle className="mr-2 h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <FiCopy className="mr-2 h-4 w-4" />
                        Copy
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={handleExportPdf}
                    variant="outline"
                    className="border-slate-600 text-blue-accent hover:bg-slate-700/50"
                  >
                    <FiDownload className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                  <Button
                    onClick={handleClear}
                    variant="outline"
                    className="border-slate-600 text-slate-400 hover:bg-slate-700/50 hover:text-slate-200"
                  >
                    <FiRefreshCw className="mr-2 h-4 w-4" />
                    Clear
                  </Button>
                </div>
              </>
            ) : (
              <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-sm shadow-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <FiZap className="mx-auto h-12 w-12 text-slate-600 mb-4" />
                  <p className="text-slate-400 text-lg font-medium">
                    Fill in your problem statement and click "Calculate Costs" to get started
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
