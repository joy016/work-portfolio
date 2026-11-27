"use client";

import { Box, Button, chakra, Field, Flex, Grid, Heading, Input, Text, Textarea } from "@chakra-ui/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { LuCircleAlert, LuCircleCheck, LuSend } from "react-icons/lu";
import { socialLinks } from "./socialLinks";
import { Reveal, Section, SectionHeading } from "./ui/Section";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

// PLACEHOLDER: edit your availability line.
const AVAILABILITY = "Currently open to new opportunities and collaborations.";

type FieldName = "name" | "email" | "message";
const EMPTY = { name: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: typeof EMPTY) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.message.trim()) errors.message = "Please write a short message.";
  return errors;
}

// Shared input look: rounded, soft border, visible focus ring
const inputProps = {
  borderRadius: "control",
  borderWidth: "1.5px",
  borderColor: "line.input",
  bg: "surface.raised",
  color: "text.strong",
  fontSize: "16px", // 16px+ prevents iOS zoom on focus
  _placeholder: { color: "text.subtle" },
  _hover: { borderColor: "line.hover" },
  _focusVisible: { borderColor: "accent.fg", boxShadow: "0 0 0 3px {colors.accent.muted}", outline: "none" },
  _invalid: { borderColor: "status.error", boxShadow: "none" },
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
} as const;

const labelProps = {
  textStyle: "label",
  fontSize: "14px",
  color: "text.label",
  mb: "1",
} as const;

const Contact = () => {
  const reduced = useReducedMotion();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update = (field: FieldName) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (["name", "email", "message"] as FieldName[]).find((f) => found[f]);
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    try {
      setStatus("sending");
      // loaded on demand: keeps EmailJS out of the initial page bundle
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        serviceId!,
        templateId!,
        { name: values.name, email: values.email, message: values.message },
        publicKey!,
      );
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  const email = socialLinks.find((l) => l.label === "Email");

  return (
    <Section id="section4" labelledBy="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title="Get In Touch"
        subtitle={
          <>
            Have a project in mind or want to collaborate?{" "}
            <Text as="span" color="accent.fg" fontWeight="600">
              Feel free to reach out!
            </Text>
          </>
        }
      />

      <Grid templateColumns={{ base: "1fr", lg: "0.85fr 1.15fr" }} gap={{ base: "6", lg: "8" }} alignItems="start" maxW="1040px" mx="auto">
        {/* ── Direct contact ── */}
        <Reveal>
          <Box
            p={{ base: "6", md: "8" }}
            borderRadius="panel"
            bg="linear-gradient(160deg, {colors.surface.tint}, {colors.surface.card} 70%)"
            border="1px solid"
            borderColor="line.subtle"
            boxShadow="elev.sm"
          >
            <Flex
              display="inline-flex"
              align="center"
              gap="2"
              px="3"
              py="1"
              mb="4"
              borderRadius="full"
              bg="status.successBg"
              color="status.success"
              fontSize="13px"
              fontWeight="600"
            >
              <Box className="status-dot" w="8px" h="8px" borderRadius="full" bg="status.success" />
              Available
            </Flex>
            <Heading as="h3" textStyle="cardTitle" color="text.title" mb="2">
              Let&apos;s build something together
            </Heading>
            <Text textStyle="body" color="text.body" mb="6">
              {AVAILABILITY}
            </Text>

            <Flex as="ul" direction="column" gap="2.5" listStyleType="none">
              {socialLinks.map(({ label, href, icon: Icon, external }) => (
                <li key={label}>
                  <chakra.a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    display="flex"
                    alignItems="center"
                    gap="3"
                    minH="52px"
                    px="4"
                    borderRadius="control"
                    bg="surface.card"
                    border="1px solid"
                    borderColor="line.subtle"
                    color="text.title"
                    fontWeight="600"
                    transition="transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease"
                    _hover={{ borderColor: "line.hover", boxShadow: "elev.sm", transform: "translateX(3px)" }}
                  >
                    <Box display="grid" placeItems="center" w="34px" h="34px" borderRadius="full" bg="accent.subtle" color="accent.fg" fontSize="17px">
                      <Icon aria-hidden />
                    </Box>
                    {label}
                    {external && (
                      <chakra.span srOnly> (opens in a new tab)</chakra.span>
                    )}
                  </chakra.a>
                </li>
              ))}
            </Flex>
          </Box>
        </Reveal>

        {/* ── Form ── */}
        <Reveal delay={0.08}>
          <Box
            position="relative"
            overflow="hidden"
            p={{ base: "6", md: "8" }}
            borderRadius="panel"
            bg="surface.card"
            border="1px solid"
            borderColor="line.subtle"
            boxShadow="elev.md"
          >
            <Box
              aria-hidden
              position="absolute"
              top="0"
              left="0"
              right="0"
              h="4px"
              bg="linear-gradient(90deg, {colors.accent.brand}, {colors.accent.soft}, {colors.warm.solid})"
            />

            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  role="status"
                  initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  style={{ textAlign: "center", padding: "2rem 0" }}
                >
                  <Box mx="auto" mb="4" w="56px" h="56px" display="grid" placeItems="center" borderRadius="full" bg="status.successBg" color="status.success" fontSize="28px">
                    <LuCircleCheck aria-hidden />
                  </Box>
                  <Heading as="h3" fontFamily="heading" fontSize="22px" color="accent.fg" mb="2">
                    Message sent!
                  </Heading>
                  <Text textStyle="body" color="text.muted">
                    Thanks for reaching out, I&apos;ll get back to you soon.
                  </Text>
                  <Button
                    mt="6"
                    minH="44px"
                    borderRadius="full"
                    variant="outline"
                    borderColor="accent.fg"
                    color="accent.fg"
                    textStyle="label"
                    onClick={() => {
                      setValues(EMPTY);
                      setStatus("idle");
                    }}
                    _hover={{ bg: "accent.solid", color: "accent.contrast", borderColor: "accent.solid" }}
                  >
                    Send another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={handleSubmit}
                  aria-labelledby="contact-title"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Flex direction="column" gap="5">
                    <Flex gap="4" direction={{ base: "column", sm: "row" }}>
                      <Field.Root flex="1" invalid={!!errors.name} required>
                        <Field.Label {...labelProps}>Name</Field.Label>
                        <Input id="contact-name" name="name" autoComplete="name" placeholder="John Doe" h="48px" value={values.name} onChange={update("name")} {...inputProps} />
                        <Field.ErrorText>{errors.name}</Field.ErrorText>
                      </Field.Root>
                      <Field.Root flex="1" invalid={!!errors.email} required>
                        <Field.Label {...labelProps}>Email</Field.Label>
                        <Input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="me@example.com" h="48px" value={values.email} onChange={update("email")} {...inputProps} />
                        <Field.ErrorText>{errors.email}</Field.ErrorText>
                      </Field.Root>
                    </Flex>

                    <Field.Root invalid={!!errors.message} required>
                      <Field.Label {...labelProps}>Message</Field.Label>
                      <Textarea id="contact-message" name="message" placeholder="Tell me about your project..." minH="150px" resize="vertical" value={values.message} onChange={update("message")} {...inputProps} />
                      <Field.ErrorText>{errors.message}</Field.ErrorText>
                    </Field.Root>

                    {status === "error" && (
                      <Flex role="alert" gap="2.5" align="flex-start" p="3.5" borderRadius="control" bg="status.errorBg" color="status.error" fontSize="14px" fontWeight="500">
                        <Box mt="0.5" flexShrink={0}>
                          <LuCircleAlert aria-hidden />
                        </Box>
                        <Text>
                          Sorry, your message couldn&apos;t be sent. Please try again
                          {email ? (
                            <>
                              {" "}or email me directly at{" "}
                              <chakra.a href={email.href} textDecoration="underline">
                                {email.href.replace("mailto:", "")}
                              </chakra.a>
                            </>
                          ) : null}
                          .
                        </Text>
                      </Flex>
                    )}

                    <Button
                      type="submit"
                      loading={status === "sending"}
                      loadingText="Sending message"
                      spinnerPlacement="start"
                      w="100%"
                      minH="52px"
                      borderRadius="full"
                      textStyle="label"
                      fontSize="17px"
                      bg="accent.solid"
                      color="accent.contrast"
                      boxShadow="elev.md"
                      _hover={{ bg: "accent.emphasis", boxShadow: "elev.lg" }}
                    >
                      <LuSend aria-hidden />
                      Send me a message
                    </Button>
                  </Flex>
                </motion.form>
              )}
            </AnimatePresence>
          </Box>
        </Reveal>
      </Grid>
    </Section>
  );
};

export default Contact;
