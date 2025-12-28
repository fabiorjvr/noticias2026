"""
Teste de APIs de Notícias para BRASIL
Compara: NewsData.io, NewsAPI, GNews, Currents
"""
import os
import json
import time
from datetime import datetime
from typing import Dict, Any, List
import requests
from dotenv import load_dotenv
from rich.console import Console
from rich.table import Table

load_dotenv()
console = Console()

# =============================================================================
# CONFIGURAÇÃO
# =============================================================================
OUTPUT_FILE = "outputs/news_brasil.json"
COUNTRY = "br"
CATEGORY = "business"
LANGUAGE = "pt"


# =============================================================================
# 1. NEWSDATA.IO (Seu Atual)
# =============================================================================
def test_newsdata_brasil() -> Dict[str, Any]:
    """Testa NewsData.io para notícias do Brasil"""
    console.print("\n[cyan]🔍 Testando NewsData.io...[/cyan]")
    
    api_key = os.getenv("NEWSDATA_API_KEY")
    if not api_key:
        return {"status": "error", "message": "API key não encontrada"}
    
    url = f"https://newsdata.io/api/1/news"
    params = {
        "apikey": api_key,
        "country": COUNTRY,
        "category": CATEGORY,
        "language": LANGUAGE
    }
    
    start = time.time()
    try:
        response = requests.get(url, params=params, timeout=15)
        latency = int((time.time() - start) * 1000)
        response.raise_for_status()
        data = response.json()
        
        articles = []
        for item in data.get("results", [])[:5]:
            articles.append({
                "title": item.get("title"),
                "description": item.get("description"),
                "source": item.get("source_id"),
                "url": item.get("link"),
                "published": item.get("pubDate"),
                "category": item.get("category", [])
            })
        
        result = {
            "status": "success",
            "api_name": "NewsData.io",
            "latency_ms": latency,
            "total_results": len(articles),
            "articles": articles,
            "rate_limit": {
                "remaining": "N/A",
                "limit": "200/day"
            }
        }
        
        console.print(f"[green]✓ NewsData.io: {len(articles)} notícias em {latency}ms[/green]")
        return result
        
    except requests.exceptions.RequestException as e:
        console.print(f"[red]✗ NewsData.io falhou: {str(e)}[/red]")
        return {
            "status": "error",
            "api_name": "NewsData.io",
            "error": str(e)
        }


# =============================================================================
# 2. NEWSAPI.ORG
# =============================================================================
def test_newsapi_brasil() -> Dict[str, Any]:
    """Testa NewsAPI.org para notícias do Brasil"""
    console.print("\n[cyan]🔍 Testando NewsAPI.org...[/cyan]")
    
    api_key = os.getenv("NEWSAPI_KEY")
    if not api_key:
        console.print("[yellow]⚠ NewsAPI key não configurada (skip)[/yellow]")
        return {"status": "skipped", "api_name": "NewsAPI.org"}
    
    url = "https://newsapi.org/v2/top-headlines"
    params = {
        "apiKey": api_key,
        "country": COUNTRY,
        "category": "business"
    }
    
    start = time.time()
    try:
        response = requests.get(url, params=params, timeout=15)
        latency = int((time.time() - start) * 1000)
        response.raise_for_status()
        data = response.json()
        
        articles = []
        for item in data.get("articles", [])[:5]:
            articles.append({
                "title": item.get("title"),
                "description": item.get("description"),
                "source": item.get("source", {}).get("name"),
                "url": item.get("url"),
                "published": item.get("publishedAt"),
                "category": ["business"]
            })
        
        result = {
            "status": "success",
            "api_name": "NewsAPI.org",
            "latency_ms": latency,
            "total_results": len(articles),
            "articles": articles,
            "rate_limit": {
                "remaining": "N/A",
                "limit": "100/day"
            }
        }
        
        console.print(f"[green]✓ NewsAPI.org: {len(articles)} notícias em {latency}ms[/green]")
        return result
        
    except requests.exceptions.RequestException as e:
        console.print(f"[red]✗ NewsAPI.org falhou: {str(e)}[/red]")
        return {
            "status": "error",
            "api_name": "NewsAPI.org",
            "error": str(e)
        }


# =============================================================================
# 3. GNEWS.IO
# =============================================================================
def test_gnews_brasil() -> Dict[str, Any]:
    """Testa GNews.io para notícias do Brasil"""
    console.print("\n[cyan]🔍 Testando GNews.io...[/cyan]")
    
    api_key = os.getenv("GNEWS_API_KEY")
    if not api_key:
        console.print("[yellow]⚠ GNews key não configurada (skip)[/yellow]")
        return {"status": "skipped", "api_name": "GNews.io"}
    
    url = "https://gnews.io/api/v4/top-headlines"
    params = {
        "token": api_key,
        "country": COUNTRY,
        "category": "business",
        "lang": LANGUAGE,
        "max": 5
    }
    
    start = time.time()
    try:
        response = requests.get(url, params=params, timeout=15)
        latency = int((time.time() - start) * 1000)
        response.raise_for_status()
        data = response.json()
        
        articles = []
        for item in data.get("articles", []):
            articles.append({
                "title": item.get("title"),
                "description": item.get("description"),
                "source": item.get("source", {}).get("name"),
                "url": item.get("url"),
                "published": item.get("publishedAt"),
                "category": ["business"]
            })
        
        result = {
            "status": "success",
            "api_name": "GNews.io",
            "latency_ms": latency,
            "total_results": len(articles),
            "articles": articles,
            "rate_limit": {
                "remaining": "N/A",
                "limit": "100/day"
            }
        }
        
        console.print(f"[green]✓ GNews.io: {len(articles)} notícias em {latency}ms[/green]")
        return result
        
    except requests.exceptions.RequestException as e:
        console.print(f"[red]✗ GNews.io falhou: {str(e)}[/red]")
        return {
            "status": "error",
            "api_name": "GNews.io",
            "error": str(e)
        }


# =============================================================================
# 4. FALLBACK (notícias fictícias para teste)
# =============================================================================
def get_fallback_news() -> Dict[str, Any]:
    """Notícias fictícias para teste quando APIs falham"""
    return {
        "status": "fallback",
        "api_name": "Fallback",
        "latency_ms": 0,
        "total_results": 3,
        "articles": [
            {
                "title": "Petrobras anuncia investimento de R$ 120 bi",
                "description": "Estatal detalha plano estratégico 2025-2029",
                "source": "Valor Econômico",
                "url": "#",
                "published": datetime.now().isoformat(),
                "category": ["business"]
            },
            {
                "title": "Ibovespa fecha em alta puxado por commodities",
                "description": "Índice sobe 1.2% com Vale e Petrobras",
                "source": "InfoMoney",
                "url": "#",
                "published": datetime.now().isoformat(),
                "category": ["business"]
            },
            {
                "title": "BC mantém Selic em 10.50% pela terceira vez",
                "description": "Copom sinaliza cautela com inflação",
                "source": "G1",
                "url": "#",
                "published": datetime.now().isoformat(),
                "category": ["business"]
            }
        ]
    }


# =============================================================================
# MAIN - Comparação de APIs
# =============================================================================
def main():
    console.print("\n[bold magenta]📰 TESTE DE APIS - NOTÍCIAS BRASIL[/bold magenta]\n")
    
    # Testar todas as APIs
    results = {
        "timestamp": datetime.now().isoformat(),
        "country": COUNTRY,
        "category": CATEGORY,
        "apis": []
    }
    
    # Executar testes
    results["apis"].append(test_newsdata_brasil())
    results["apis"].append(test_newsapi_brasil())
    results["apis"].append(test_gnews_brasil())
    
    # Se todas falharam, usar fallback
    successful = [r for r in results["apis"] if r.get("status") == "success"]
    if not successful:
        console.print("\n[red]⚠ Todas as APIs falharam, usando fallback[/red]")
        results["apis"].append(get_fallback_news())
    
    # Salvar resultados
    os.makedirs("outputs", exist_ok=True)
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    
    # Exibir tabela comparativa
    console.print("\n[bold cyan]📊 COMPARAÇÃO DE PERFORMANCE[/bold cyan]\n")
    table = Table(show_header=True, header_style="bold magenta")
    table.add_column("API", style="cyan")
    table.add_column("Status", style="green")
    table.add_column("Latência", justify="right")
    table.add_column("Notícias", justify="right")
    table.add_column("Rate Limit")
    
    for api_result in results["apis"]:
        status = api_result.get("status", "unknown")
        status_emoji = {
            "success": "✅",
            "error": "❌",
            "skipped": "⏭️",
            "fallback": "🔄"
        }.get(status, "❓")
        
        table.add_row(
            api_result.get("api_name", "Unknown"),
            f"{status_emoji} {status}",
            f"{api_result.get('latency_ms', 0)}ms",
            str(api_result.get("total_results", 0)),
            api_result.get("rate_limit", {}).get("limit", "N/A")
        )
    
    console.print(table)
    
    # Recomendação
    console.print(f"\n[bold green]✅ Resultados salvos em: {OUTPUT_FILE}[/bold green]")
    
    if successful:
        best = min(successful, key=lambda x: x.get("latency_ms", 9999))
        console.print(f"\n[bold yellow]⭐ Melhor API: {best['api_name']} ({best['latency_ms']}ms)[/bold yellow]")
    
    return results


if __name__ == "__main__":
    main()