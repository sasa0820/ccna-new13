import questionsFixedData from './questions_fixed.json';
import manifestData from './database_manifest.json';
import { QuestionItem } from '../types/question';

// Directly load verified CCNA new 13-PDF question dataset
export const ALL_QUESTIONS: QuestionItem[] = (questionsFixedData as unknown) as QuestionItem[];
export const DATABASE_MANIFEST = manifestData;

export const QUESTION_TYPE_COUNTS = {
  all: ALL_QUESTIONS.length,
  single_choice: ALL_QUESTIONS.filter(q => q.type === 'single_choice').length,
  multiple_choice: ALL_QUESTIONS.filter(q => q.type === 'multiple_choice').length,
  drag_and_drop: ALL_QUESTIONS.filter(q => q.type === 'drag_and_drop').length,
  simulation: ALL_QUESTIONS.filter(q => q.type === 'simulation').length,
};

// Category mapping and counts
export interface CategoryInfo {
  id: string;
  name: string;
  count: number;
  description: string;
  iconName: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'Network Fundamentals',
    name: 'ネットワーク基礎 (Network Fundamentals)',
    count: ALL_QUESTIONS.filter(q => q.category === 'Network Fundamentals').length,
    description: 'TCP/UDP、ケーブル、IPv4サブネット、IPv6アドレス構成・種別',
    iconName: 'Network'
  },
  {
    id: 'Network Access',
    name: 'ネットワークアクセス (Network Access)',
    count: ALL_QUESTIONS.filter(q => q.category === 'Network Access').length,
    description: 'スイッチング基礎、VLAN/トランク、STP/RSTP、EtherChannel、ワイヤレス(WLC/AP)、IF状態',
    iconName: 'Server'
  },
  {
    id: 'IP Connectivity',
    name: 'IP接続性 (IP Connectivity)',
    count: ALL_QUESTIONS.filter(q => q.category === 'IP Connectivity').length,
    description: 'ルーティング基礎、スタティックルート、OSPFv2、FHRP (HSRP/VRRP/GLBP)',
    iconName: 'Route'
  },
  {
    id: 'IP Services',
    name: 'IPサービス (IP Services)',
    count: ALL_QUESTIONS.filter(q => q.category === 'IP Services').length,
    description: 'NAT/PAT、DHCP、DNS、NTP、QoS、SNMP、Syslog',
    iconName: 'Cpu'
  },
  {
    id: 'Security Fundamentals',
    name: 'セキュリティ基礎 (Security Fundamentals)',
    count: ALL_QUESTIONS.filter(q => q.category === 'Security Fundamentals').length,
    description: 'AAA、SSH、ACL (標準/拡張)、ポートセキュリティ、DHCPスヌーピング、VPN',
    iconName: 'ShieldCheck'
  },
  {
    id: 'Automation and Programmability',
    name: '自動化とプログラマビリティ (Automation)',
    count: ALL_QUESTIONS.filter(q => q.category === 'Automation and Programmability' || q.category.includes('Automation')).length,
    description: 'Ansible/Puppet/Chef、Cisco DNA Center、SDN/仮想化、REST API、JSON、AI/機械学習',
    iconName: 'Bot'
  },
  {
    id: 'Simulation',
    name: 'シミュレーション演習 (Simulation / CLI)',
    count: ALL_QUESTIONS.filter(q => q.type === 'simulation' || q.part.toLowerCase().includes('sim')).length,
    description: '全11シナリオ・実機Cisco IOSコマンド設定とトポロジ構成図の実践演習',
    iconName: 'Terminal'
  }
];

export const PART_LIST = [
  { id: 'sec1_1', name: '1.1 ネットワーク基礎', count: ALL_QUESTIONS.filter(q => q.part === 'sec1_1').length, source: '1.1.pdf' },
  { id: 'sec1_2', name: '1.2 IPv4', count: ALL_QUESTIONS.filter(q => q.part === 'sec1_2').length, source: '1.2.pdf' },
  { id: 'sec1_3', name: '1.3 IPv6', count: ALL_QUESTIONS.filter(q => q.part === 'sec1_3').length, source: '1.3.pdf' },
  { id: 'sec2_1', name: '2.1 スイッチング基礎', count: ALL_QUESTIONS.filter(q => q.part === 'sec2_1').length, source: '2.1.pdf' },
  { id: 'sec2_2', name: '2.2 ワイヤレス', count: ALL_QUESTIONS.filter(q => q.part === 'sec2_2').length, source: '2.2.pdf' },
  { id: 'sec2_3', name: '2.3 インターフェース状態', count: ALL_QUESTIONS.filter(q => q.part === 'sec2_3').length, source: '2.3.pdf' },
  { id: 'sec3_1', name: '3.1 ルーティング基礎', count: ALL_QUESTIONS.filter(q => q.part === 'sec3_1').length, source: '3.1.pdf' },
  { id: 'sec3_2', name: '3.2 ルーティング', count: ALL_QUESTIONS.filter(q => q.part === 'sec3_2').length, source: '3.2.pdf' },
  { id: 'sec3_3', name: '3.3 FHRP', count: ALL_QUESTIONS.filter(q => q.part === 'sec3_3').length, source: '3.3.pdf' },
  { id: 'sec4', name: '4. IPサービス', count: ALL_QUESTIONS.filter(q => q.part === 'sec4').length, source: '4.pdf' },
  { id: 'sec5', name: '5. セキュリティ基礎', count: ALL_QUESTIONS.filter(q => q.part === 'sec5').length, source: '5.pdf' },
  { id: 'sec6', name: '6. 自動化とプログラマビリティ', count: ALL_QUESTIONS.filter(q => q.part === 'sec6').length, source: '6.pdf' },
  { id: 'simulation', name: 'シミュレーション演習 (11題)', count: ALL_QUESTIONS.filter(q => q.type === 'simulation' || q.part === 'simulation').length, source: 'simulation.pdf' },
];

export function getQuestionById(id: string): QuestionItem | undefined {
  return ALL_QUESTIONS.find(q => q.id === id);
}
