import { createFileRoute, Link } from '@tanstack/react-router'
import * as z from 'zod'

const numberToBigInt = z.codec(z.int(), z.bigint(), {
  decode: (num) => BigInt(num),
  encode: (bigint) => Number(bigint),
});

const searchSchema = z.object({
  codec: numberToBigInt.optional(),
})

export const Route = createFileRoute('/')({
  component: Home, validateSearch: searchSchema, search: {
    middlewares: [({ search, next }) => {
      const input: z.input<typeof searchSchema> = search
      // @ts-expect-error search is typed as schema input
      const output: z.output<typeof searchSchema> = search

      console.log(`codec is of type ${typeof input.codec}`)
      console.log('types say it should be a number')

      try {
        const decoded = searchSchema.decode(input)
        console.log('successfully decoded from input -> output', decoded)
      } catch {
        console.log('failed to decode from input -> output')
        console.log('the types lied!!')
      }

      try {
        const encoded = searchSchema.encode(output)
        console.log('successfully encoded from output -> input', encoded)
      } catch {
        console.log('failed to encode from output -> input')
        console.log('the types were right after all...')
      }

      return next(search)
    }]
} })

function Home() {
  return (
    <div>
      <h1>Search middleware types</h1>
      <p>We have defined a Zod codec which converts an input number to a BigInt output.</p>
      <p>Going to <Link to="/" search={{ codec: 9001 }}>?codec=9001</Link> according to types makes <code>codec</code> available in middleware as a number.</p>
      <p>In reality it is a BigInt. Check the console for details.</p>
    </div>
  )
}
