export type Project = {
  id: string
  title: string
  year: string
  description: string
  tags: string[]
  previewLabel: string
  linkLabel: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'Neural Mesh Protocol',
    year: '/2024',
    description:
      'Decentralized compute architecture for low-latency edge processing in distributed robotic swarms.',
    tags: ['RUST_CORE', 'GRPC', 'WASM'],
    previewLabel: 'NO_SIGNAL_RENDER',
    linkLabel: 'VIEW_DATA_LOG',
  },
  {
    id: '02',
    title: 'Kinetic OS Interface',
    year: '/2023',
    description:
      'A haptic-first operating system designed for extreme-environment manufacturing consoles.',
    tags: ['REACT', 'HAPTICS_API', 'CANVAS_2D'],
    previewLabel: 'LIVE_PREVIEW_READY',
    linkLabel: 'ACCESS_MODULE',
    featured: true,
  },
  {
    id: '03',
    title: 'Void Vector Engine',
    year: '/2023',
    description:
      'Procedural geometry generator for simulating non-Euclidean structural stress points.',
    tags: ['C++', 'VULKAN', 'SIMD'],
    previewLabel: 'NO_SIGNAL_RENDER',
    linkLabel: 'VIEW_DATA_LOG',
  },
  {
    id: '04',
    title: 'Titan Mesh Grid',
    year: '/2022',
    description:
      'Autonomous energy distribution network designed for high-altitude telemetry relay stations.',
    tags: ['PYTHON', 'IOT', 'AWS_IOT'],
    previewLabel: 'NO_SIGNAL_RENDER',
    linkLabel: 'VIEW_DATA_LOG',
  },
  {
    id: '05',
    title: 'Atlas HMI Suite',
    year: '/2022',
    description:
      'Human-Machine Interface design system for industrial heavy machinery and cockpit telemetry.',
    tags: ['FIGMA', 'SVG', 'JSON'],
    previewLabel: 'NO_SIGNAL_RENDER',
    linkLabel: 'VIEW_DATA_LOG',
  },
  {
    id: '06',
    title: 'Spectral Crypt',
    year: '/2021',
    description:
      'Quantum-resistant encryption layer for sub-zero server environments using biometric salts.',
    tags: ['GOLANG', 'CRYPTO_PALS', 'REDIS'],
    previewLabel: 'NO_SIGNAL_RENDER',
    linkLabel: 'VIEW_DATA_LOG',
  },
]
