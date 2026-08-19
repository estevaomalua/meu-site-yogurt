// Dados dos produtos — altere aqui para mudar nome, preço, imagem ou descrição.
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // em Kwanzas (Kz)
  image: string;
  emoji: string;
  accent: 'pink' | 'lemon' | 'grape' | 'cream';
}

export const products: Product[] = [
  {
    id: 'morango',
    name: 'Iogurte de Morango',
    description: 'Iogurte cremoso com sabor intenso de morango.',
    price: 1500,
    image:
      'https://images.pexels.com/photos/10874048/pexels-photo-10874048.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    emoji: '🍓',
    accent: 'pink',
  },
  {
    id: 'manga',
    name: 'Iogurte de Manga',
    description: 'Iogurte refrescante com sabor natural de manga.',
    price: 1500,
    image:
      'https://images.pexels.com/photos/7190366/pexels-photo-7190366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    emoji: '🥭',
    accent: 'lemon',
  },
  {
    id: 'baunilha',
    name: 'Iogurte de Baunilha',
    description: 'Iogurte suave e cremoso com sabor de baunilha.',
    price: 1500,
    image:
      'https://images.pexels.com/photos/765548/pexels-photo-765548.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    emoji: '🍦',
    accent: 'cream',
  },
  {
    id: 'frutos-vermelhos',
    name: 'Iogurte de Frutos Vermelhos',
    description: 'Uma combinação deliciosa de frutos vermelhos.',
    price: 1800,
    image:
      'https://images.pexels.com/photos/822647/pexels-photo-822647.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    emoji: '🍒',
    accent: 'grape',
  },
];

// Formata um valor em Kwanzas — ex: 1500 -> "1.500 Kz"
export function formatKz(value: number): string {
  return value.toLocaleString('pt-AO') + ' Kz';
}
