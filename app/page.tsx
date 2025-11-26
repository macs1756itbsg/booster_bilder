"use client"; // для Next.js 13 app directory
import { useEffect, useMemo, useState } from "react";
import {
  TextField,
  Button,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  OutlinedInput,
  Checkbox,
  ListItemText,
  SelectChangeEvent,
} from "@mui/material";
import { toast } from "react-toastify";

// seo promosion

//15 templ
// titi jkhjjl jlj llkj {{country}}

//додати поле мова і поле специфікація сфери

//  https://www.ad-agents.com/

interface Igap {
  id: number;
  label: string;
  value: string;
}

interface Icountry {
  id: string;
  country: string;
  cities: string[];
}
interface Ilanguage {
  id: string;
  name: string;
}

export default function Home() {
  const [countries, setCountries] = useState<Icountry[]>([]);
  const [languages, setLanguages] = useState<Ilanguage[]>([]);
  const [gaps, setGaps] = useState<Igap[]>([]);
  const [countTemplates, setCountTemplates] = useState<number>(1);

  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedGaps, setSelectedGaps] = useState<number[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [domain, setDomain] = useState("");
  const [serviceSector, setServiceSector] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const countriesRes = await fetch("/data/countries.json");
      const gapRes = await fetch("/data/gap.json");
      const languages = await fetch("/data/languages.json");
      setCountries(await countriesRes.json());
      setGaps(await gapRes.json());
      setLanguages(await languages.json());
    };
    fetchData();
  }, []);

  const handleCreate = () => {
    const selectedCountriesData = countries.filter((c) =>
      selectedCountries.includes(c.id)
    );
    const selectedGapsData = gaps.filter((g) => selectedGaps.includes(g.id));

    toast.success("JSON created successfully and copied to clipboard.");
  };

  const handleGapsChange = (e: SelectChangeEvent<unknown>) => {
    setSelectedGaps([Number(e.target.value)]);
  };

  const handleLanguageChange = (e: SelectChangeEvent<unknown>) => {
    setSelectedLanguages([e.target.value as string]);
  };

  const handleCountriesChange = (e: SelectChangeEvent<string[]>) => {
    setSelectedCountries(e.target.value as string[]);
  };

  const countReceivedElements = useMemo(() => {
    if (countTemplates > 0 && countries.length > 0) {
      const selectedCountriesData = countries.filter((c) =>
        selectedCountries.includes(c.id)
      );

      return selectedCountriesData.reduce((acc, current, index, arr) => {
        return acc + countTemplates * current.cities.length;
      }, 0);
    }
  }, [countTemplates, countries, selectedCountries]);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <Typography variant="h4" gutterBottom sx={{ marginTop: "140px" }}>
        Visibility Booster
      </Typography>
      <Typography variant="body1" gutterBottom>
        Boost your domain visibility using gaps and target countries.
      </Typography>

      <TextField
        placeholder="https://snoika.com/"
        label="Domain"
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        fullWidth
        margin="normal"
      />

      <TextField
        placeholder="AI Visibility"
        label="Service Sector"
        value={serviceSector}
        onChange={(e) => setServiceSector(e.target.value)}
        fullWidth
        margin="normal"
      />

      <TextField
        placeholder="13"
        label="Count of templates"
        value={countTemplates}
        onChange={(e) => setCountTemplates(Number(e.target.value))}
        fullWidth
        margin="normal"
        type="number"
        inputProps={{ min: 0, step: 1 }}
      />

      {/* lang */}
      <FormControl fullWidth margin="normal">
        <InputLabel>Output language</InputLabel>
        <Select
          value={selectedLanguages}
          onChange={handleLanguageChange}
          input={<OutlinedInput label="Output language" />}
          renderValue={(selected) =>
            languages
              .filter((l) => selected.includes(l.id))
              .map((l) => l.name)
              .join(", ")
          }
        >
          {languages.map((language) => (
            <MenuItem key={language.id} value={language.id}>
              <Checkbox checked={selectedLanguages.includes(language.id)} />
              <ListItemText primary={language.name} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {/* lang */}

      {/* gap */}
      <FormControl fullWidth margin="normal">
        <InputLabel>Gap</InputLabel>
        <Select
          value={selectedGaps}
          onChange={handleGapsChange}
          input={<OutlinedInput label="Gap" />}
          renderValue={(selected) =>
            gaps
              .filter((g) => selected.includes(g.id))
              .map((g) => g.label)
              .join(", ")
          }
        >
          {gaps.map((gap) => (
            <MenuItem key={gap.id} value={gap.id}>
              <Checkbox checked={selectedGaps.includes(gap.id)} />
              <ListItemText primary={gap.label} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {/* gap */}

      {/* Countries */}
      <FormControl fullWidth margin="normal">
        <InputLabel>Countries</InputLabel>
        <Select
          multiple
          value={selectedCountries}
          onChange={handleCountriesChange}
          input={<OutlinedInput label="Countries" />}
          renderValue={(selected) =>
            countries
              .filter((c) => selected.includes(c.id))
              .map((c) => c.country)
              .join(", ")
          }
        >
          {countries.map((country) => (
            <MenuItem key={country.id} value={country.id}>
              <Checkbox checked={selectedCountries.includes(country.id)} />
              <ListItemText primary={country.country} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {/* Countries */}

      <Typography variant="body1" gutterBottom sx={{ marginTop: "24px" }}>
        You will receive {countReceivedElements ?? 0} items.
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={handleCreate}
        fullWidth
        sx={{ mt: 2 }}
      >
        Create JSON
      </Button>
    </div>
  );
}
