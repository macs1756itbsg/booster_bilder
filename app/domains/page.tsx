"use client";
import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import Link from "next/link";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface ServiceSector {
  id: number;
  name: string;
  domainId: number;
  createdAt: string;
}

interface Domain {
  id: number;
  name: string;
  createdAt: string;
  serviceSectors: ServiceSector[];
}

export default function DomainsComponent() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDomains = async () => {
      try {
        const res = await fetch("/api/domains", { method: "GET" });
        const data: Domain[] = await res.json();
        setDomains(data);
      } catch (error) {
        console.error("Failed to fetch domains", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDomains();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "auto", marginTop: "200px" }}>
      {domains.map((domain) => (
        <Accordion key={domain.id}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{domain.name}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List>
              {domain.serviceSectors.map((sector) => (
                <ListItem key={sector.id} disablePadding>
                  <Link
                    href={`/api/template/${sector.id}`}
                    passHref
                    className="mt-2"
                    target="_blank"
                  >
                    <ListItemText
                      primary={sector.name}
                      sx={{ cursor: "pointer", color: "primary.main" }}
                    />
                  </Link>
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
