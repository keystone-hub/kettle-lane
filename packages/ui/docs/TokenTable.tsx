import tokens from '../tokens/tokens.json';

interface Token {
  use: string;
  value?: string;
  light?: string;
  dark?: string;
}

const Swatch = ({ value }: { value: string }) => (
  <span style={{ display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
    <span style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #8888', background: value }} />
    <code>{value}</code>
  </span>
);

export function TokenTable({ group }: { group: keyof typeof tokens }) {
  const items = Object.entries(tokens[group] as Record<string, Token>);
  const isColor = group === 'color';

  return (
    <table style={{ width: '100%' }}>
      <thead>
        <tr>
          <th>Name</th>
          {isColor ? (
            <>
              <th>Light</th>
              <th>Dark</th>
            </>
          ) : (
            <th>Value</th>
          )}
          <th>What it is for</th>
        </tr>
      </thead>
      <tbody>
        {items.map(([name, token]) => (
          <tr key={name}>
            <td>
              <code>
                {group}-{name}
              </code>
            </td>
            {isColor ? (
              <>
                <td>
                  <Swatch value={token.light!} />
                </td>
                <td>
                  <Swatch value={token.dark!} />
                </td>
              </>
            ) : (
              <td>
                <code>{token.value}</code>
              </td>
            )}
            <td>{token.use}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
