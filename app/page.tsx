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
import { toast, ToastContainer } from "react-toastify";
import Link from "next/link";

//  https://www.ad-agents.com/
export interface Igap {
  id: number;
  label: string;
  value: string;
}

interface Icity {
  name_local: string;
  name_en: string;
}

export interface Icountry {
  id: string;
  country: string;
  country_en: string;
  cities: Icity[];
}
export interface Ilanguage {
  id: string;
  name: string;
}

const getCurrentDate = () => {
  const today = new Date();
  const formatted = today.toLocaleDateString("uk-UA");
  return formatted;
};

export default function Home() {
  const [countries, setCountries] = useState<Icountry[]>([]);
  const [languages, setLanguages] = useState<Ilanguage[]>([]);
  const [gaps, setGaps] = useState<Igap[]>([]);
  const [countTemplates, setCountTemplates] = useState<number>(1);
  const [startDate, setStartDate] = useState(getCurrentDate());

  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedGaps, setSelectedGaps] = useState<number[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [domain, setDomain] = useState("");
  const [serviceSector, setServiceSector] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const countriesRes = await fetch("/data/countries.json");
      const gapRes = await fetch("/data/gap.json");
      const languages = await fetch("/data/languages.json");

      const languagesData: Ilanguage[] = await languages.json();
      const gapsData: Igap[] = await gapRes.json();
      const countriesData: Icountry[] = await countriesRes.json();

      setCountries(countriesData);
      setGaps(gapsData);
      setLanguages(languagesData);

      setSelectedLanguages([
        languagesData.filter((l) => l.name === "English")[0].id,
      ]);

      setSelectedGaps([gapsData.filter((l) => l.value === "1d")[0].id]);

      setSelectedCountries([
        countriesData.filter((l) => l.country_en === "United States")[0].id,
      ]);
    };
    fetchData();
  }, []);

  const handleCreate = async () => {
    setIsSaving(true);
    const selectedCountriesData = countries.filter((c) =>
      selectedCountries.includes(c.id)
    );
    const selectedGapsData = gaps.filter((g) => selectedGaps.includes(g.id));

    const selectedLanguageData = languages.filter((l) =>
      selectedLanguages.includes(l.id)
    );

    const payload = {
      language: selectedLanguageData,
      gap: selectedGapsData,
      countries: selectedCountriesData,
      domain,
      serviceSector,
      countTemplates,
      startDate,
    };

    try {
      const res = await fetch("/api/visibility-booster", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      setResult(data.data);

      setIsSaving(false);
    } catch (error) {
      toast.error(JSON.stringify(error));
    }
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

      const n = selectedCountriesData.reduce((acc, current) => {
        return acc + countTemplates * current.cities.length;
      }, 0);

      // calculating and templates with country name
      return n + countries.length - 1;
    }
  }, [countTemplates, countries, selectedCountries]);

  return (
    <>
      <ToastContainer position="top-right" />
      <div
        style={{
          padding: "20px",
          maxWidth: "600px",
          margin: "0 auto",
          paddingBottom: "140px",
        }}
      >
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

        <TextField
          placeholder="01.12.2000"
          label="Start date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          fullWidth
          margin="normal"
          type="string"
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

        <Typography
          variant="body1"
          gutterBottom
          sx={{ marginTop: "24px", marginBottom: "24px" }}
        >
          You will receive {countReceivedElements ?? 0} items.
        </Typography>

        <Button
          disabled={!result}
          variant="contained"
          color="primary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                JSON.stringify(result, null, 2)
              );
              toast.success(
                "JSON created successfully and copied to clipboard."
              );
              setResult(null);
            } catch (err) {
              toast.error("Failed to copy JSON");
              console.error(err);
            }
          }}
          sx={{
            padding: "8px 16px",
            fontSize: "14px",
            textTransform: "none",
          }}
        >
          Copy JSON
        </Button>

        <Link href="domains" className="text-blue-500" target="_blank">
          <Typography variant="body1" gutterBottom sx={{ marginTop: "24px" }}>
            Dashboard
          </Typography>
        </Link>

        <Button
          disabled={isSaving}
          variant="contained"
          color="primary"
          onClick={handleCreate}
          fullWidth
          sx={{ mt: 2 }}
        >
          Create JSON
        </Button>
      </div>
    </>
  );
}
