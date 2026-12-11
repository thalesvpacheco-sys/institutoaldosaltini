import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog migrado do WordPress antigo (54 artigos, 10/12/2026). O nome do arquivo é o endereço: /<nome>/.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descricao: z.string(),
      data: z.coerce.date(),
      atualizado: z.coerce.date(),
      categorias: z.array(z.string()),
      imagem: image().optional(),
    }),
});

export const collections = { blog };
