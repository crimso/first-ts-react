type PersonProps = {
  name: string;
  age: number;
  hasDog: boolean;
};

export function Person({ name, age, hasDog }: PersonProps) {
  return (
    <div>
      <h2>
        {name} ({age} year)
      </h2>
      <p>{hasDog ? "Yes have" : "NO dont have"}</p>
    </div>
  );
}

//!---This is an older version how to write it ---!//

export const Persona: React.FC<PersonProps> = ({ name, age, hasDog }) => {
  return (
    <div>
      <h2>
        {name} ({age} year)
      </h2>
      <p>{hasDog ? "Yes have" : "NO dont have"}</p>
    </div>
  );
};

//*TEST*//
