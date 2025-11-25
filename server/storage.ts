import { type MenuItem, type InsertMenuItem, type RecommendationHistory, type InsertRecommendation } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  getRandomMenuItem(category?: string): Promise<MenuItem | undefined>;
  addRecommendation(recommendation: InsertRecommendation): Promise<RecommendationHistory>;
  getRecommendationHistory(): Promise<RecommendationHistory[]>;
}

export class MemStorage implements IStorage {
  private menuItems: Map<string, MenuItem>;
  private recommendations: Map<string, RecommendationHistory>;

  constructor() {
    this.menuItems = new Map();
    this.recommendations = new Map();
    this.initializeMenuData();
  }

  private initializeMenuData() {
    const initialMenus: Omit<MenuItem, "id">[] = [
      // 한식
      { name: "김치찌개", category: "한식", description: "푸짐한 김치와 돼지고기가 들어간 얼큰한 찌개" },
      { name: "된장찌개", category: "한식", description: "구수한 된장에 두부와 채소를 넣은 건강한 한 끼" },
      { name: "비빔밥", category: "한식", description: "다양한 나물과 고추장을 비벼 먹는 영양 만점 밥" },
      { name: "불고기", category: "한식", description: "달콤 짭짤한 양념에 재운 소고기 구이" },
      { name: "삼겹살", category: "한식", description: "고소한 돼지 삼겹살 구이" },
      { name: "김치볶음밥", category: "한식", description: "김치와 밥을 볶은 간단하지만 맛있는 메뉴" },
      { name: "제육볶음", category: "한식", description: "매콤달콤한 양념에 볶은 돼지고기" },
      { name: "순두부찌개", category: "한식", description: "부드러운 순두부와 해물이 들어간 얼큰한 찌개" },
      { name: "갈비탕", category: "한식", description: "푹 고아낸 소갈비 국물이 일품인 보양식" },
      { name: "냉면", category: "한식", description: "시원한 육수에 면을 말아 먹는 여름철 별미" },
      
      // 중식
      { name: "짜장면", category: "중식", description: "달콤한 춘장 소스에 면을 비벼 먹는 국민 메뉴" },
      { name: "짬뽕", category: "중식", description: "얼큰한 국물에 해물과 야채가 가득한 면 요리" },
      { name: "탕수육", category: "중식", description: "바삭한 튀김옷을 입힌 돼지고기와 새콤달콤한 소스" },
      { name: "마파두부", category: "중식", description: "매콤한 사천식 두부 요리" },
      { name: "유산슬", category: "중식", description: "여러 해산물과 채소를 볶은 중화 요리" },
      { name: "깐풍기", category: "중식", description: "바삭하게 튀긴 닭고기에 매콤달콤한 소스" },
      { name: "볶음밥", category: "중식", description: "계란과 야채를 넣어 볶은 고소한 밥" },
      { name: "양장피", category: "중식", description: "해파리와 야채를 곁들인 시원한 중화 요리" },
      
      // 일식
      { name: "초밥", category: "일식", description: "신선한 생선을 밥 위에 올린 일본 대표 요리" },
      { name: "라멘", category: "일식", description: "진한 육수에 면을 말아 먹는 일본식 면 요리" },
      { name: "돈카츠", category: "일식", description: "바삭하게 튀긴 두툼한 돼지고기 커틀릿" },
      { name: "우동", category: "일식", description: "쫄깃한 면발의 일본식 국수" },
      { name: "회덮밥", category: "일식", description: "신선한 회를 밥 위에 올려 먹는 건강한 한 끼" },
      { name: "규동", category: "일식", description: "달콤 짭짤한 소고기 덮밥" },
      { name: "오야코동", category: "일식", description: "닭고기와 계란을 올린 일본식 덮밥" },
      { name: "야끼소바", category: "일식", description: "볶음 면에 야채와 고기를 곁들인 요리" },
      
      // 양식
      { name: "스테이크", category: "양식", description: "육즙 가득한 소고기 구이" },
      { name: "파스타", category: "양식", description: "다양한 소스와 재료로 만든 이탈리아 면 요리" },
      { name: "피자", category: "양식", description: "치즈와 토핑이 가득한 이탈리아식 빵" },
      { name: "햄버거", category: "양식", description: "패티와 야채를 빵 사이에 넣은 미국식 샌드위치" },
      { name: "샐러드", category: "양식", description: "신선한 야채와 드레싱으로 만든 건강식" },
      { name: "리조또", category: "양식", description: "크림 소스에 쌀을 조리한 이탈리아 요리" },
      { name: "오므라이스", category: "양식", description: "볶음밥을 계란으로 감싼 일본식 양식" },
      
      // 분식
      { name: "떡볶이", category: "분식", description: "매콤달콤한 양념에 떡과 어묵을 볶은 한국 길거리 음식" },
      { name: "순대", category: "분식", description: "돼지 창자에 당면을 넣어 만든 전통 음식" },
      { name: "튀김", category: "분식", description: "야채나 어묵을 튀긴 바삭한 간식" },
      { name: "김밥", category: "분식", description: "밥과 야채, 햄 등을 김으로 말아 만든 한국식 롤" },
      { name: "라면", category: "분식", description: "매콤한 국물에 면을 끓인 간편식" },
      { name: "쫄면", category: "분식", description: "쫄깃한 면에 매콤달콤한 양념을 비벼 먹는 요리" },
      
      // 카페
      { name: "샌드위치", category: "카페", description: "빵 사이에 다양한 재료를 넣은 간편식" },
      { name: "샐러드", category: "카페", description: "신선한 채소와 토핑으로 구성한 건강식" },
      { name: "파니니", category: "카페", description: "눌러서 구운 따뜻한 샌드위치" },
      { name: "크로와상", category: "카페", description: "버터향 가득한 프랑스식 페이스트리" },
      { name: "베이글", category: "카페", description: "쫄깃한 도넛 모양의 빵" },
    ];

    initialMenus.forEach((menu) => {
      const id = randomUUID();
      this.menuItems.set(id, { ...menu, id });
    });
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      (item) => item.category === category
    );
  }

  async getRandomMenuItem(category?: string): Promise<MenuItem | undefined> {
    const items = category
      ? await this.getMenuItemsByCategory(category)
      : await this.getMenuItems();
    
    if (items.length === 0) return undefined;
    
    const randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
  }

  async addRecommendation(insertRecommendation: InsertRecommendation): Promise<RecommendationHistory> {
    const id = randomUUID();
    const recommendation: RecommendationHistory = {
      ...insertRecommendation,
      id,
      recommendedAt: new Date(),
    };
    this.recommendations.set(id, recommendation);
    return recommendation;
  }

  async getRecommendationHistory(): Promise<RecommendationHistory[]> {
    return Array.from(this.recommendations.values())
      .sort((a, b) => b.recommendedAt.getTime() - a.recommendedAt.getTime());
  }
}

export const storage = new MemStorage();
