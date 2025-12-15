import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { problemStatement, usageTier, modelPreference, includeRai } = body

    // Validate inputs
    if (!problemStatement || problemStatement.trim().length < 20) {
      return NextResponse.json(
        { error: 'Problem statement must be at least 20 characters' },
        { status: 400 }
      )
    }

    // Call the Cost Calculator Manager agent
    const agentResponse = await fetch(
      'https://api.lyzr.ai/v1/workflow/execute',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.LYZR_API_KEY || '',
        },
        body: JSON.stringify({
          agent_id: '69406e014659bbff857123b6',
          input: {
            problem_statement: problemStatement,
            usage_tier: usageTier,
            model_preference: modelPreference,
            include_rai: includeRai,
          },
        }),
      }
    )

    if (!agentResponse.ok) {
      console.error('Agent error:', agentResponse.statusText)
      // Return mock data for development
      return NextResponse.json(
        generateMockResponse(problemStatement, usageTier, modelPreference, includeRai)
      )
    }

    const agentData = await agentResponse.json()

    // Parse and structure the response
    const result = {
      architecture: {
        agent_count: agentData.architecture?.agent_count ?? 2,
        kb_count: agentData.architecture?.kb_count ?? 1,
        tool_count: agentData.architecture?.tool_count ?? 1,
        description: agentData.architecture?.description ?? 'Multi-agent system',
      },
      costs: agentData.costs || generateDefaultCosts(usageTier, modelPreference),
      summary: agentData.summary ?? null,
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Cost calculation error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate costs' },
      { status: 500 }
    )
  }
}

function generateMockResponse(
  problemStatement: string,
  usageTier: string,
  modelPreference: string,
  includeRai: boolean
) {
  const baseAgentCost = 5
  const baseKBCost = 3
  const baseToolCost = 2
  const raiCost = includeRai ? 5 : 0

  const agentCount = problemStatement.length > 100 ? 3 : 2
  const kbCount = problemStatement.toLowerCase().includes('kb') ? 1 : 0
  const toolCount = problemStatement.toLowerCase().includes('slack') ? 2 : 1

  const usageCosts: Record<string, number> = {
    Low: 0,
    Medium: 2,
    High: 5,
  }

  const modelCosts: Record<string, { input: number; output: number }> = {
    'GPT-4.1': { input: 0.003, output: 0.006 },
    'GPT-5': { input: 0.015, output: 0.02 },
    'GPT-5 Mini': { input: 0.00075, output: 0.003 },
  }

  const usageTierCost = usageCosts[usageTier as keyof typeof usageCosts] || 0
  const modelCost = modelCosts[modelPreference as keyof typeof modelCosts] || { input: 0.003, output: 0.006 }

  const agentsCost = agentCount * baseAgentCost
  const kbCost = kbCount * baseKBCost
  const toolsCost = toolCount * baseToolCost

  const inputTokens = 10000
  const outputTokens = 5000
  const tokenCost = (inputTokens * modelCost.input + outputTokens * modelCost.output) / 100

  const totalCost =
    agentsCost + kbCost + toolsCost + usageTierCost + raiCost + tokenCost

  return {
    architecture: {
      agent_count: agentCount,
      kb_count: kbCount,
      tool_count: toolCount,
      description: 'AI-powered solution with integrated tools and knowledge base',
    },
    costs: {
      agents: {
        quantity: agentCount,
        unit_cost: baseAgentCost,
        total: agentsCost,
      },
      knowledge_base: {
        quantity: kbCount,
        unit_cost: baseKBCost,
        total: kbCost,
      },
      tools: {
        quantity: toolCount,
        unit_cost: baseToolCost,
        total: toolsCost,
      },
      usage_tier: {
        tier: usageTier,
        cost: usageTierCost,
      },
      rai: {
        enabled: includeRai,
        cost: raiCost,
      },
      model_usage: {
        model: modelPreference,
        input_tokens: inputTokens,
        output_tokens: outputTokens,
        cost: tokenCost,
      },
      total_monthly: Math.round(totalCost * 100) / 100,
    },
    summary: {
      problem: problemStatement.substring(0, 100),
      agents_needed: agentCount,
      estimated_monthly_cost: Math.round(totalCost * 100) / 100,
      model_selected: modelPreference,
    },
  }
}

function generateDefaultCosts(
  usageTier: string,
  modelPreference: string
) {
  return {
    agents: {
      quantity: 2,
      unit_cost: 5,
      total: 10,
    },
    knowledge_base: {
      quantity: 1,
      unit_cost: 3,
      total: 3,
    },
    tools: {
      quantity: 1,
      unit_cost: 2,
      total: 2,
    },
    usage_tier: {
      tier: usageTier,
      cost: 2,
    },
    rai: {
      enabled: false,
      cost: 0,
    },
    model_usage: {
      model: modelPreference,
      input_tokens: 10000,
      output_tokens: 5000,
      cost: 0.45,
    },
    total_monthly: 17.45,
  }
}
